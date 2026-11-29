import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  cityCompletion,
  courseQuestions,
  emptyCourse,
  findStage,
  findStop,
  getCityLockReason,
  getStageLockReason,
  getStopLockReason,
  highestUnlockedStage,
  isCityCompleted,
  isCityUnlocked,
  isCourseAnswerCorrect,
  isCourseProgress,
  isLessonStopId,
  isLessonWatched,
  isPracticeStopId,
  isStageCompleted,
  isStageUnlocked,
  isStopUnlocked,
  markLessonWatched,
  markStageVisited,
  nextCourseStop,
  nextStopInStage,
  stageCompletion,
  stagesForCity,
  stopsForStage,
  stopStateInStage,
  storyCities,
  storyLessons,
  storyStages,
  storyStops,
} from './story-logic'
import type { CourseProgress, LessonStopId, PracticeStopId, StageId } from './story-logic'

function completeStage(progress: CourseProgress, stageId: StageId): CourseProgress {
  let next = progress
  for (const stop of stopsForStage(stageId)) {
    if (stop.activity === 'lesson' && !stop.bonus) {
      next = markLessonWatched(next, stop.id as LessonStopId)
    } else if (stop.activity === 'practice') {
      const pid = stop.id as PracticeStopId
      next = {
        ...next,
        practices: {
          ...next.practices,
          [pid]: {
            last: { id: `${pid}-done`, correct: courseQuestions[pid].length, at: '2026-11-29T00:00:00.000Z' },
          },
        },
      }
    }
  }
  return next
}

describe('GramLab Story Mode — Complete 12-City Basic Course (75 Classes + Exams + Audiobooks)', () => {
  it('defines all 12 geographically ordered cities, 76 stages, and 89+ official embedded YouTube videos', () => {
    assert.deepEqual(
      storyCities.map((c) => c.id),
      ['nyc', 'miami', 'toronto', 'chicago', 'la', 'sf', 'vancouver', 'dublin', 'london', 'edinburgh', 'capetown', 'sydney'],
    )
    assert.equal(storyStages.length, 76)
    assert.equal(stagesForCity('nyc').length, 8)
    assert.equal(stagesForCity('miami').length, 5)
    assert.equal(stagesForCity('toronto').length, 7)
    assert.equal(stagesForCity('chicago').length, 6)
    assert.equal(stagesForCity('la').length, 7)
    assert.equal(stagesForCity('sf').length, 6)
    assert.equal(stagesForCity('vancouver').length, 7)
    assert.equal(stagesForCity('dublin').length, 6)
    assert.equal(stagesForCity('london').length, 8)
    assert.equal(stagesForCity('edinburgh').length, 6)
    assert.equal(stagesForCity('capetown').length, 5)
    assert.equal(stagesForCity('sydney').length, 5)

    // Verify every single stage & stop is structurally valid and linked cleanly
    for (const stage of storyStages) {
      assert.ok(stage.stops.length >= 4, `Stage ${stage.id} must have at least 4 stops`)
      assert.ok(stage.overworldX > 0 && stage.overworldX < 100, `Stage ${stage.id} X out of bounds`)
      assert.ok(stage.overworldY > 0 && stage.overworldY < 100, `Stage ${stage.id} Y out of bounds`)
      for (const stopId of stage.stops) {
        const stop = findStop(stopId)
        assert.equal(stop.stageId, stage.id)
        if (stop.activity === 'lesson') assert.ok(isLessonStopId(stop.id), `Missing lesson ${stop.id}`)
        if (stop.activity === 'practice') {
          assert.ok(isPracticeStopId(stop.id), `Missing practice ${stop.id}`)
          assert.ok(courseQuestions[stop.id].length >= 2, `Practice ${stop.id} needs >= 2 questions`)
        }
      }
    }

    // Verify all 75 numbered classes exist and every single lesson/exam/audiobook has a valid 11-char YouTube ID
    for (let n = 1; n <= 75; n += 1) {
      assert.ok(isLessonStopId(`class-${n}`), `Missing official class-${n}`)
    }
    const lessons = Object.values(storyLessons)
    assert.ok(lessons.length >= 89, `Expected >= 89 official videos, found ${lessons.length}`)
    for (const lesson of lessons) {
      assert.match(lesson.videoId, /^[A-Za-z0-9_-]{11}$/, `Lesson ${lesson.id} must have a valid 11-char YouTube ID`)
    }
    assert.equal(storyLessons['listening-hp-1'].format, 'audiobook')
    assert.equal(storyLessons['listening-hp-2'].format, 'audiobook')
    assert.equal(storyLessons['listening-hp-b1'].format, 'audiobook')
  })

  it('allows free exploration across all 12 cities and 76 stages by default', () => {
    const progress = { ...emptyCourse(), started: true }
    for (const city of storyCities) {
      assert.equal(isCityUnlocked(progress, city.id), true)
    }
    assert.equal(isStageUnlocked(progress, 'nyc-rooftop'), true)
    assert.equal(isStageUnlocked(progress, 'miami-deco'), true)
    assert.equal(isStageUnlocked(progress, 'toronto-niagara'), true)
    assert.equal(isStageUnlocked(progress, 'sf-goldengate'), true)
    assert.equal(isStageUnlocked(progress, 'london-tower'), true)
    assert.equal(isStageUnlocked(progress, 'sydney-opera'), true)
    assert.equal(isStopUnlocked(progress, 'class-75'), true)
  })

  it('enforces strict sequential unlocking inside Stage 1 before unlocking Stage 2 when freeExplore is false', () => {
    let progress = { ...emptyCourse(), started: true, freeExplore: false }

    assert.equal(isStageUnlocked(progress, 'nyc-street'), true)
    assert.equal(isStopUnlocked(progress, 'class-1'), true)
    assert.equal(isStopUnlocked(progress, 'practice-a'), false)
    assert.equal(isStopUnlocked(progress, 'practice-b'), false)
    assert.equal(isStopUnlocked(progress, 'enter-cafe'), false)
    assert.equal(isStageUnlocked(progress, 'nyc-cafe'), false)
    assert.equal(stopStateInStage(progress, 'practice-a'), 'locked')
    assert.ok(getStopLockReason(progress, 'practice-a')?.includes('Clase 01'))
    assert.ok(getStageLockReason(progress, 'nyc-cafe')?.includes('Etapa 1'))
    assert.ok(getCityLockReason(progress, 'miami')?.includes('Nueva York'))

    progress = markLessonWatched(progress, 'class-1')
    assert.equal(isLessonWatched(progress, 'class-1'), true)
    assert.equal(isStopUnlocked(progress, 'practice-a'), true)
    assert.equal(isStopUnlocked(progress, 'practice-b'), true)
    assert.equal(isStopUnlocked(progress, 'enter-cafe'), false)
    assert.equal(nextStopInStage(progress, 'nyc-street'), 'practice-a')

    progress = {
      ...progress,
      practices: {
        'practice-a': { last: { id: 'p1', correct: 4, at: '2026-11-29T00:00:00.000Z' } },
        'practice-b': { skipped: true },
      },
    }
    assert.equal(isStageCompleted(progress, 'nyc-street'), true)
    assert.equal(isStopUnlocked(progress, 'enter-cafe'), true)
    assert.equal(isStageUnlocked(progress, 'nyc-cafe'), true)
    assert.equal(isStageUnlocked(progress, 'nyc-park'), false)
    assert.equal(highestUnlockedStage(progress), 'nyc-cafe')
    assert.equal(nextCourseStop(progress), 'class-2')
  })

  it('unlocks all 12 cities in exact geographic proximity order when freeExplore is false', () => {
    let progress = { ...emptyCourse(), started: true, freeExplore: false }

    for (let c = 0; c < storyCities.length; c += 1) {
      const city = storyCities[c]
      assert.equal(isCityUnlocked(progress, city.id), true, `${city.name} should now be unlocked`)
      if (c + 1 < storyCities.length) {
        assert.equal(isCityUnlocked(progress, storyCities[c + 1].id), false, `${storyCities[c + 1].name} must stay locked before finishing ${city.name}`)
      }
      for (const stage of stagesForCity(city.id)) {
        progress = completeStage(progress, stage.id)
      }
      assert.equal(isCityCompleted(progress, city.id), true)
      assert.deepEqual(cityCompletion(progress, city.id), { done: city.stages.length, total: city.stages.length })
    }

    assert.equal(isCityUnlocked(progress, 'sydney'), true)
    assert.equal(isCityCompleted(progress, 'sydney'), true)
    assert.equal(isStopUnlocked(progress, 'sydney-finale'), true)
  })

  it('validates v1 legacy and expanded progress payloads accurately', () => {
    const legacy = {
      version: 1,
      avatar: 'avatar-2',
      started: true,
      watched: true,
      lastStop: 'practice-a',
      practices: {
        'practice-a': { last: { id: 'a1', correct: 3, at: '2026-01-01T00:00:00.000Z' } },
      },
    }
    assert.equal(isCourseProgress(legacy), true)

    const updated = markStageVisited(emptyCourse(), 'toronto-niagara')
    assert.equal(isCourseProgress(updated), true)
    assert.equal(findStage('toronto-niagara').cityId, 'toronto')
    assert.deepEqual(stageCompletion(emptyCourse(), 'nyc-subway'), { done: 0, total: 3 })
    assert.equal(isCourseProgress({ version: 2 }), false)
  })

  it('normalizes answers with apostrophes, spacing, and trailing punctuation', () => {
    const q = courseQuestions['practice-b'][2]
    assert.equal(isCourseAnswerCorrect(q, '  We’re   students! '), true)
    assert.equal(isCourseAnswerCorrect(q, 'we are students.'), true)
    assert.equal(isCourseAnswerCorrect(q, 'We is students'), false)
    assert.ok(storyStops.length >= 300)
  })
})
