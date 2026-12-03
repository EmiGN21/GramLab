import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  cityCompletion,
  courseQuestions,
  emptyCourse,
  findQuestionById,
  findStage,
  findStop,
  getCityLockReason,
  getGraduationStatus,
  getPendingMistakes,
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
  recordMistake,
  resolveMistake,
  stageCompletion,
  stagesForCity,
  stopsForStage,
  stopStateInStage,
  storyCities,
  storyLessons,
  storyStages,
  storyStops,
  upcomingWorldCities,
} from './story-logic'
import type { CourseProgress, LessonStopId, PracticeStopId, StageId } from './story-logic'
import { expansionStageBackdrops } from './basic-course-expansion'
import { advancedStageBackdrops } from './advanced-course-expansion'
import { getPackStats, getUnlockedVerbsCount, isPackItemEarned, packItems } from './pack-inventory'
import { allItems } from './catalog'
import { MIGUEL_SEQUENCES, getMiguelTip, resolveMiguelFrame } from './miguel-coach-logic'
import type { MiguelMode, MiguelPoseId } from './miguel-coach-logic'
import { evaluateHomeworkSubmission, getHomeworkForLesson } from './lesson-homework'
import { createDemoProfileProgress, DEMO_STEPS } from './demo-showcase'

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

describe('GramLab Story Mode — Complete 14-City World (Basic + Advanced + Traveler Pack)', () => {
  it('defines all 14 geographically ordered cities, 88 stages, and 130+ official embedded YouTube videos', () => {
    assert.deepEqual(
      storyCities.map((c) => c.id),
      [
        'nyc',
        'miami',
        'toronto',
        'chicago',
        'la',
        'sf',
        'vancouver',
        'dublin',
        'london',
        'edinburgh',
        'capetown',
        'sydney',
        'auckland',
        'singapore',
      ],
    )
    assert.equal(upcomingWorldCities.length, 0)
    assert.equal(storyStages.length, 88)
    assert.equal(stagesForCity('auckland').length, 6)
    assert.equal(stagesForCity('singapore').length, 6)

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

    // Verify all 75 basic classes + all 32 advanced classes + advanced certificate exam exist with valid 11-char IDs
    for (let n = 1; n <= 75; n += 1) {
      assert.ok(isLessonStopId(`class-${n}`), `Missing official basic class-${n}`)
    }
    for (let n = 1; n <= 32; n += 1) {
      assert.ok(isLessonStopId(`adv-class-${n}`), `Missing official advanced adv-class-${n}`)
    }
    assert.ok(isLessonStopId('adv-exam-cert'))
    assert.equal(storyLessons['audiobook-hp-c1'].format, 'audiobook')

    const lessons = Object.values(storyLessons)
    assert.ok(lessons.length >= 130, `Expected >= 130 official videos, found ${lessons.length}`)
    for (const lesson of lessons) {
      assert.match(lesson.videoId, /^[A-Za-z0-9_-]{11}$/, `Lesson ${lesson.id} must have a valid 11-char YouTube ID`)
    }
  })

  it('allows free exploration across all 14 cities and 88 stages by default', () => {
    const progress = { ...emptyCourse(), started: true }
    for (const city of storyCities) {
      assert.equal(isCityUnlocked(progress, city.id), true)
    }
    assert.equal(isStageUnlocked(progress, 'auckland-ponsonby'), true)
    assert.equal(isStageUnlocked(progress, 'singapore-gardens'), true)
    assert.equal(isStopUnlocked(progress, 'adv-exam-cert'), true)
  })

  it('enforces strict sequential unlocking inside Stage 1 before unlocking Stage 2 when freeExplore is false', () => {
    let progress = { ...emptyCourse(), started: true, freeExplore: false }

    assert.equal(isStageUnlocked(progress, 'nyc-street'), true)
    assert.equal(isStopUnlocked(progress, 'class-1'), true)
    assert.equal(isStopUnlocked(progress, 'practice-a'), false)
    assert.equal(isStageUnlocked(progress, 'nyc-cafe'), false)
    assert.equal(stopStateInStage(progress, 'practice-a'), 'locked')
    assert.ok(getStopLockReason(progress, 'practice-a')?.includes('Clase 01'))
    assert.ok(getStageLockReason(progress, 'nyc-cafe')?.includes('Etapa 1'))
    assert.ok(getCityLockReason(progress, 'miami')?.includes('Nueva York'))

    progress = markLessonWatched(progress, 'class-1')
    assert.equal(isLessonWatched(progress, 'class-1'), true)
    assert.equal(isStopUnlocked(progress, 'practice-a'), true)
    assert.equal(nextStopInStage(progress, 'nyc-street'), 'practice-a')

    progress = {
      ...progress,
      practices: {
        'practice-a': { last: { id: 'p1', correct: 4, at: '2026-11-29T00:00:00.000Z' } },
        'practice-b': { skipped: true },
      },
    }
    assert.equal(isStageCompleted(progress, 'nyc-street'), true)
    assert.equal(isStageUnlocked(progress, 'nyc-cafe'), true)
    assert.equal(highestUnlockedStage(progress), 'nyc-cafe')
    assert.equal(nextCourseStop(progress), 'class-2')
  })

  it('unlocks all 14 cities in exact geographic proximity order when freeExplore is false', () => {
    let progress = { ...emptyCourse(), started: true, freeExplore: false }

    for (let c = 0; c < storyCities.length; c += 1) {
      const city = storyCities[c]
      assert.equal(isCityUnlocked(progress, city.id), true, `${city.name} should now be unlocked`)
      if (c + 1 < storyCities.length) {
        assert.equal(
          isCityUnlocked(progress, storyCities[c + 1].id),
          false,
          `${storyCities[c + 1].name} must stay locked before finishing ${city.name}`,
        )
      }
      for (const stage of stagesForCity(city.id)) {
        progress = completeStage(progress, stage.id)
      }
      assert.equal(isCityCompleted(progress, city.id), true)
      assert.deepEqual(cityCompletion(progress, city.id), { done: city.stages.length, total: city.stages.length })
    }

    assert.equal(isCityCompleted(progress, 'singapore'), true)
    assert.equal(isStopUnlocked(progress, 'singapore-finale'), true)
  })

  it('progressively fills the Traveler Pack cloth and links every audiobook and grammar notebook to real catalog data', () => {
    const validCatalogIds = new Set(allItems.map((i) => i.id))
    for (const item of packItems) {
      if (item.topicId) {
        assert.ok(validCatalogIds.has(item.topicId), `Pack item ${item.id} references unknown topic ${item.topicId}`)
      }
      if (item.audioStopId) {
        assert.ok(isLessonStopId(item.audioStopId), `Pack item ${item.id} references unknown audio stop ${item.audioStopId}`)
      }
    }

    const fresh = emptyCourse()
    const freshStats = getPackStats(fresh)
    assert.ok(freshStats.earned < freshStats.total, 'Pack should start partially filled and grow over time')
    assert.equal(getUnlockedVerbsCount(fresh), 20)

    let progressed = markLessonWatched(fresh, 'class-1')
    progressed = markLessonWatched(progressed, 'class-3')
    progressed = markLessonWatched(progressed, 'class-14')
    progressed = markStageVisited(progressed, 'london-baker')
    const laterStats = getPackStats(progressed)
    assert.ok(laterStats.earned > freshStats.earned, 'Completing classes and visiting cities must fill the pack')
    assert.ok(getUnlockedVerbsCount(progressed) > 20)

    const hpLondon = packItems.find((i) => i.id === 'book-hp-b1-london')!
    assert.equal(isPackItemEarned(fresh, hpLondon), false)
    assert.equal(isPackItemEarned(progressed, hpLondon), true)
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
    const updated = markStageVisited(emptyCourse(), 'singapore-gardens')
    assert.equal(isCourseProgress(updated), true)
    assert.equal(findStage('singapore-gardens').cityId, 'singapore')
    assert.deepEqual(stageCompletion(emptyCourse(), 'nyc-subway'), { done: 0, total: 3 })
    assert.equal(isCourseProgress({ version: 2 }), false)
  })

  it('normalizes answers with apostrophes, spacing, and trailing punctuation', () => {
    const q = courseQuestions['practice-b'][2]
    assert.equal(isCourseAnswerCorrect(q, '  We’re   students! '), true)
    assert.equal(isCourseAnswerCorrect(q, 'we are students.'), true)
    assert.equal(isCourseAnswerCorrect(q, 'We is students'), false)
    assert.ok(storyStops.length >= 360)
  })

  it('assigns bespoke city landmarks, urban street-art alleys, and cozy neighborhood backdrops across Arco I & II', () => {
    assert.equal(expansionStageBackdrops['miami-deco'], 'miami-ocean')
    assert.equal(expansionStageBackdrops['miami-wynwood'], 'urban-murals')
    assert.equal(expansionStageBackdrops['sf-painted'], 'cozy-town')
    assert.equal(expansionStageBackdrops['toronto-kensington'], 'toronto-kensington')
    assert.equal(expansionStageBackdrops['toronto-distillery'], 'cozy-town')
    assert.equal(expansionStageBackdrops['chicago-bean'], 'chicago-loop')
    assert.equal(expansionStageBackdrops['la-beverly'], 'la-boulevard')
    assert.equal(expansionStageBackdrops['la-venice'], 'urban-murals')
    assert.equal(expansionStageBackdrops['vancouver-gastown'], 'vancouver-gastown')
    assert.equal(expansionStageBackdrops['dublin-temple'], 'dublin-temple')
    assert.equal(expansionStageBackdrops['edinburgh-royal'], 'edinburgh-mile')
    assert.equal(expansionStageBackdrops['capetown-bokaap'], 'capetown-bokaap')
    assert.equal(expansionStageBackdrops['sydney-opera'], 'sydney-harbour')
    assert.equal(advancedStageBackdrops['auckland-ponsonby'], 'auckland-ponsonby')
    assert.equal(advancedStageBackdrops['auckland-queen'], 'cozy-town')
    assert.equal(advancedStageBackdrops['singapore-chinatown'], 'urban-murals')
  })

  it('tracks practice mistakes for the Cuaderno de Repaso and computes Basic & Master graduation tiers', () => {
    const q1 = courseQuestions['practice-a'][0]
    const q2 = courseQuestions['practice-b'][0]
    let p = emptyCourse()
    assert.equal(getPendingMistakes(p).length, 0)
    assert.equal(getGraduationStatus(p).tier, 'traveler')

    p = recordMistake(p, q1.id)
    p = recordMistake(p, q1.id) // deduplicates
    p = recordMistake(p, q2.id)
    assert.equal(getPendingMistakes(p).length, 2)
    assert.equal(findQuestionById(q1.id)?.city.id, 'nyc')

    p = resolveMistake(p, q1.id)
    assert.equal(getPendingMistakes(p).length, 1)
    assert.equal(isCourseProgress({ ...p, studentName: 'Emiliano' }), true)
    assert.equal(isCourseProgress({ ...p, mistakes: [123] as unknown as string[] }), false)

    // Basic graduation triggers when Sydney final stage completes
    const sydneyStages = stagesForCity('sydney')
    const sydneyFinal = sydneyStages[sydneyStages.length - 1]
    const basicDone = completeStage(p, sydneyFinal.id)
    assert.equal(getGraduationStatus(basicDone).basicGraduated, true)
    assert.equal(getGraduationStatus(basicDone).tier, 'basic-grad')

    // Master graduation triggers when Singapore final stage completes
    const singaporeStages = stagesForCity('singapore')
    const singaporeFinal = singaporeStages[singaporeStages.length - 1]
    const masterDone = completeStage(basicDone, singaporeFinal.id)
    assert.equal(getGraduationStatus(masterDone).masterGraduated, true)
    assert.equal(getGraduationStatus(masterDone).tier, 'master-grad')
  })

  it('cycles Profesor Miguel teaching poses cleanly across all welcome, lesson, audiobook, and practice modes', () => {
    const validPoses = new Set<MiguelPoseId>(['wave', 'explain', 'book', 'think', 'headphones'])
    const modes: MiguelMode[] = [
      'welcome',
      'lesson',
      'audiobook',
      'practice-ready',
      'practice-active',
      'practice-correct',
      'practice-wrong',
      'practice-victory',
    ]

    for (const mode of modes) {
      const seq = MIGUEL_SEQUENCES[mode]
      assert.ok(seq.frames.length >= 2, `Mode ${mode} must animate across at least 2 poses`)
      assert.ok(seq.intervalMs >= 500, `Mode ${mode} interval should be readable`)
      for (let tick = 0; tick < 8; tick += 1) {
        const pose = resolveMiguelFrame(mode, tick)
        assert.ok(validPoses.has(pose), `Invalid pose ${pose} for mode ${mode}`)
      }
      assert.equal(resolveMiguelFrame(mode, 0), resolveMiguelFrame(mode, seq.frames.length))
      const tip0 = getMiguelTip(mode, 0)
      const tip1 = getMiguelTip(mode, 1)
      assert.ok(tip0.length > 8 && tip1.length > 8, `Mode ${mode} must provide Spanish coaching tips`)
    }

    assert.equal(resolveMiguelFrame('audiobook', 0), 'headphones')
    assert.equal(resolveMiguelFrame('practice-wrong', 0), 'think')
    assert.equal(MIGUEL_SEQUENCES['practice-correct'].sparkle, true)
    assert.equal(MIGUEL_SEQUENCES['practice-victory'].sparkle, true)
    assert.equal(MIGUEL_SEQUENCES['practice-wrong'].sparkle, false)
  })

  it('evaluates only verified official end-of-video class homework with contractions, synonyms, and near-miss detection', () => {
    const class1Hw = getHomeworkForLesson('class-1')
    assert.ok(class1Hw, 'Class 1 official homework must exist')
    assert.equal(class1Hw.tasks.length, 6)

    // All 6 exact sentences from Profesor Miguel's Class #1 final slide (mixing I'm / I am and accepted synonyms)
    const perfectEval = evaluateHomeworkSubmission(class1Hw, [
      "I’m with my mom!",
      'I am with my sister.',
      "I'm with your dad",
      'I am with your friend',
      "I'm with your friends",
      'I am with your siblings',
    ])
    assert.equal(perfectEval.perfect, true)
    assert.equal(perfectEval.correct, 6)
    assert.equal(perfectEval.total, 6)

    // Mixed answers: 2 correct, 1 near-miss ("almost"), 2 wrong, 1 blank
    const mixedEval = evaluateHomeworkSubmission(class1Hw, [
      'I am with my mother',
      'I am with my sister friend', // high token overlap -> almost
      'He is with my dad',
      "I'm with your friend",
      'They are my friends',
      '',
    ])
    assert.equal(mixedEval.perfect, false)
    assert.equal(mixedEval.results[0].status, 'correct')
    assert.equal(mixedEval.results[1].status, 'almost')
    assert.equal(mixedEval.results[2].status, 'wrong')
    assert.equal(mixedEval.results[3].status, 'correct')
    assert.equal(mixedEval.results[4].status, 'wrong')
    assert.equal(mixedEval.results[5].status, 'wrong')
    assert.ok(mixedEval.results[2].modelAnswer.length > 5)

    // Unverified classes must return null (never invent homework!)
    assert.equal(getHomeworkForLesson('class-2'), null)
    assert.equal(getHomeworkForLesson('adv-class-1'), null)
  })

  it('builds a valid Profesor Miguel demo tour and reversible showcase profile with homework and diploma unlocked', () => {
    assert.equal(DEMO_STEPS.length, 6)
    const demoProfile = createDemoProfileProgress()
    assert.equal(isCourseProgress(demoProfile), true)
    assert.equal(demoProfile.studentName, 'Prof. Miguel (Demo)')
    assert.equal(getGraduationStatus(demoProfile).basicGraduated, true)
    assert.ok(getPendingMistakes(demoProfile).length >= 1)
    assert.equal(demoProfile.homeworks?.['class-1']?.correct, 6)
  })
})
