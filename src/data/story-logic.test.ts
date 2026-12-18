import fs from 'node:fs'
import path from 'node:path'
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
import { immersionStageBackdrops } from './immersion-course-expansion'
import { getPackStats, getUnlockedVerbsCount, isPackItemEarned, masterTensesRows, packItems } from './pack-inventory'
import { allItems, findItem, tenseGrid } from './catalog'
import { contentIssues } from './integrity'
import { MIGUEL_SEQUENCES, getMiguelTip, resolveMiguelFrame } from './miguel-coach-logic'
import type { MiguelMode, MiguelPoseId } from './miguel-coach-logic'
import {
  evaluateHomeworkSubmission,
  getHomeworkForLesson,
  getOfficialHomeworkSummary,
  officialVideoHomeworks,
} from './lesson-homework'
import {
  buildDemoShareUrl,
  createDemoProfileProgress,
  DEMO_STEPS,
  isDemoLaunchRequested,
} from './demo-showcase'
import {
  ALL_FOREGROUND_AMBIENCES,
  countDistinctForegroundAnimationKinds,
  getForegroundPropsForAmbience,
} from './scene-foreground'
import { irregularVerbs } from './verbs'
import {
  filterIrregularVerbs,
  filterLibraryItems,
  getLessonsForTopic,
  getLibraryStats,
  getVerbPattern,
  hasColorCodedTokens,
} from './notes-helpers'
import { builtInFlashcards, commonFlashcards, courseFlashcards } from './flashcards'
import {
  filterFlashcards,
  getFlashcardCategories,
  getFlashcardStats,
  isFlashcardItem,
  isFlashcardProgressEntry,
  mergeFlashcards,
  orderStudyQueue,
  validateCustomFlashcardInput,
} from './flashcards-logic'
import type { FlashcardItem, FlashcardProgressEntry, ProgressRecord } from '../types'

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

describe('GramLab Story Mode — Complete 16-City World (Basic + Advanced + Immersion + Traveler Pack)', () => {
  it('defines all 16 geographically ordered cities, 96 stages, and 147 unique official embedded YouTube videos', () => {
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
        'malta',
        'hongkong',
      ],
    )
    assert.equal(upcomingWorldCities.length, 0)
    assert.equal(storyStages.length, 96)
    assert.equal(stagesForCity('auckland').length, 6)
    assert.equal(stagesForCity('singapore').length, 6)
    assert.equal(stagesForCity('malta').length, 4)
    assert.equal(stagesForCity('hongkong').length, 4)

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

    // Verify all 75 basic classes + all 32 advanced classes + advanced certificate + Arco III immersion stops exist with unique 11-char IDs
    for (let n = 1; n <= 75; n += 1) {
      assert.ok(isLessonStopId(`class-${n}`), `Missing official basic class-${n}`)
    }
    for (let n = 1; n <= 32; n += 1) {
      assert.ok(isLessonStopId(`adv-class-${n}`), `Missing official advanced adv-class-${n}`)
    }
    assert.ok(isLessonStopId('adv-exam-cert'))
    assert.ok(isLessonStopId('listen-a1-1'))
    assert.ok(isLessonStopId('story-a1-3'))
    assert.ok(isLessonStopId('listen-b1-ex'))
    assert.ok(isLessonStopId('listen-b1-8'))
    assert.ok(isLessonStopId('audiobook-hp-b1-5'))
    assert.equal(storyLessons['audiobook-hp-c1'].format, 'audiobook')

    const lessons = Object.values(storyLessons)
    assert.ok(lessons.length >= 147, `Expected >= 147 official videos, found ${lessons.length}`)
    const seenVideoIds = new Set<string>()
    for (const lesson of lessons) {
      assert.match(lesson.videoId, /^[A-Za-z0-9_-]{11}$/, `Lesson ${lesson.id} must have a valid 11-char YouTube ID`)
      assert.equal(seenVideoIds.has(lesson.videoId), false, `Duplicate YouTube videoId ${lesson.videoId} on ${lesson.id}`)
      seenVideoIds.add(lesson.videoId)
    }
  })

  it('allows free exploration across all 16 cities and 96 stages by default', () => {
    const progress = { ...emptyCourse(), started: true }
    for (const city of storyCities) {
      assert.equal(isCityUnlocked(progress, city.id), true)
    }
    assert.equal(isStageUnlocked(progress, 'auckland-ponsonby'), true)
    assert.equal(isStageUnlocked(progress, 'singapore-gardens'), true)
    assert.equal(isStageUnlocked(progress, 'malta-harbour'), true)
    assert.equal(isStageUnlocked(progress, 'hongkong-peak'), true)
    assert.equal(isStopUnlocked(progress, 'adv-exam-cert'), true)
    assert.equal(isStopUnlocked(progress, 'audiobook-hp-b1-5'), true)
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

  it('unlocks all 16 cities in exact geographic proximity order when freeExplore is false', () => {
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
    assert.equal(isCityCompleted(progress, 'hongkong'), true)
    assert.equal(isStopUnlocked(progress, 'hongkong-finale'), true)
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
    assert.equal(immersionStageBackdrops['malta-harbour'], 'malta-valletta')
    assert.equal(immersionStageBackdrops['hongkong-peak'], 'hongkong-victoria')

    // Duplicate-token 'order' exercises (e.g. two 'I' tokens) must validate cleanly when combined by index
    const aucklandOrderQ = courseQuestions['adv-p-auckland-eden'][1]
    assert.equal(aucklandOrderQ.kind, 'order')
    assert.equal(aucklandOrderQ.options.filter((w) => w === 'I').length, 2)
    assert.equal(isCourseAnswerCorrect(aucklandOrderQ, aucklandOrderQ.options.join(' ').replace(' I lived', ' lived')), false)
    assert.equal(isCourseAnswerCorrect(aucklandOrderQ, 'If I lived here, I would hike daily'), true)
  })

  it('tracks practice mistakes for the Cuaderno de Repaso and computes Basic, Master & Immersion graduation tiers', () => {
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
    assert.equal(getGraduationStatus(masterDone).immersionGraduated, false)
    assert.equal(getGraduationStatus(masterDone).tier, 'master-grad')

    // Immersion graduation triggers when Hong Kong final stage completes
    const hkStages = stagesForCity('hongkong')
    const hkFinal = hkStages[hkStages.length - 1]
    const immersionDone = completeStage(masterDone, hkFinal.id)
    assert.equal(getGraduationStatus(immersionDone).immersionGraduated, true)
    assert.equal(getGraduationStatus(immersionDone).tier, 'immersion-grad')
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

  it('covers all verified Clases 1-75 homeworks & consignas, keeps Sin tarea classes null, and verifies every slide asset exists on disk', () => {
    const sinTareaClasses: LessonStopId[] = [
      'class-2',
      'class-4',
      'class-5',
      'class-34',
      'class-36',
      'class-37',
      'class-45',
      'class-46',
      'class-47',
      'class-48',
      'class-49',
      'class-50',
      'class-54',
      'class-55',
      'class-56',
      'class-57',
      'class-71',
      'class-72',
      'class-74',
    ]

    for (const lid of sinTareaClasses) {
      assert.equal(getHomeworkForLesson(lid), null, `Class ${lid} must NOT invent homework`)
    }

    const summary = getOfficialHomeworkSummary()
    assert.equal(summary.totalConfigured, 75 - sinTareaClasses.length, 'All 56 classes with verified homework/consigna should be present')
    assert.ok(summary.explicitHomework >= 40, `Expected >= 40 explicit/oral homeworks, got ${summary.explicitHomework}`)

    // Verify every single configured entry has valid tasks & every referenced slide image exists on disk
    for (const [lid, hw] of Object.entries(officialVideoHomeworks)) {
      assert.ok(hw, `Homework entry for ${lid} must be defined`)
      assert.ok(hw.tasks.length >= 1, `Homework ${lid} must have at least 1 task`)
      for (const task of hw.tasks) {
        assert.ok(task.modelAnswer.trim().length > 0, `Task ${task.id} needs a model answer`)
        if ((task.verificationMode ?? 'exact') === 'exact') {
          assert.ok(task.acceptedAnswers.length >= 1, `Exact task ${task.id} needs acceptedAnswers`)
        }
      }
      if (hw.slideImages) {
        for (const slide of hw.slideImages) {
          const diskPath = path.join(process.cwd(), 'public', slide.src.replace(/^\//, ''))
          assert.ok(fs.existsSync(diskPath), `Missing slide image on disk for ${lid}: ${slide.src}`)
        }
      }
    }

    // Spanish EN->ES diacritic/punctuation tolerance (Clase 21, 30, 44)
    const c21 = getHomeworkForLesson('class-21')!
    const eval21 = evaluateHomeworkSubmission(c21, [
      'donde esta mi amigo',
      '¿Como puedo cocinar pollo?',
      'Cual es tu comida favorita?',
    ])
    assert.equal(eval21.perfect, true)

    const c30 = getHomeworkForLesson('class-30')!
    const eval30 = evaluateHomeworkSubmission(c30, [
      'Scarlet compro un helado de fresa y tambien compro un helado de chocolate y una papa',
    ])
    assert.equal(eval30.perfect, true)

    // Number word equivalence (Clase 8 & 32)
    const c8 = getHomeworkForLesson('class-8')!
    const eval8 = evaluateHomeworkSubmission(c8, [
      'She has five apples',
      "She doesn't have 5 apples",
      'I have 5 apples',
      'I do not have five apples',
      'He has five apples',
      "He doesn't have five apples",
    ])
    assert.equal(eval8.perfect, true)

    // Fill-in-the-blank (Clase 62)
    const c62 = getHomeworkForLesson('class-62')!
    const eval62 = evaluateHomeworkSubmission(c62, ['a few', 'a little', 'a few'])
    assert.equal(eval62.perfect, true)

    // Guided keyword creative mode (Clase 25 & 64)
    const c25 = getHomeworkForLesson('class-25')!
    const eval25 = evaluateHomeworkSubmission(c25, ['I have many books', "I don't have much time"])
    assert.equal(eval25.perfect, true)
    const bad25 = evaluateHomeworkSubmission(c25, ['I have books', ''])
    assert.equal(bad25.perfect, false)
    assert.equal(bad25.results[0].status, 'almost')
    assert.equal(bad25.results[1].status, 'wrong')

    // Self-check + exact hybrid oral task (Clase 75)
    const c75 = getHomeworkForLesson('class-75')!
    const eval75 = evaluateHomeworkSubmission(c75, [
      'done',
      "I'm exhausted, please move over, I need to sit down for just a minute.",
    ])
    assert.equal(eval75.perfect, true)

    // Newly completed Clase 19 (all 4 questions) & Clase 35 (all 5 items including mother sentence)
    const c19 = getHomeworkForLesson('class-19')!
    assert.equal(c19.tasks.length, 4)
    assert.ok(c19.videoMomentUrl?.includes('youtube.com/watch'))
    const eval19 = evaluateHomeworkSubmission(c19, [
      '¿Comerás mi pan con mermelada?',
      '¿Cocinarás el pescado?',
      '¿Trabajarás esta mañana?',
      '¿Leerás el cuaderno o el libro?',
    ])
    assert.equal(eval19.perfect, true)

    const c35 = getHomeworkForLesson('class-35')!
    assert.equal(c35.tasks.length, 5)
    assert.equal(c35.slideImages?.length, 4)
    assert.ok(c35.videoMomentUrl?.includes('youtube.com/watch'))
    const eval35 = evaluateHomeworkSubmission(c35, [
      '¿Qué solías hacer antes de venir a mi casa?',
      'Solía vivir con mi madre, la amo.',
      'Marcela tiene un nuevo trabajo.',
      'Tengo tres hermanas, las amo, incluso cuando tengo dolor de cabeza.',
      'Tengo una pregunta para ti: ¿Tienes una hermana o un hermano? Sara, mi hermana mayor no tiene auto, pero yo sí. Bueno, que tengas un buen día.',
    ])
    assert.equal(eval35.perfect, true)

    // Newly recaptured slides for Clases 6, 7, 53, and 69
    const c6 = getHomeworkForLesson('class-6')!
    assert.equal(c6.auditNote, undefined)
    assert.ok(c6.slideImages?.[0]?.src.includes('clase-06-completa'))

    const c7 = getHomeworkForLesson('class-7')!
    assert.equal(c7.auditNote, undefined)
    assert.ok(c7.slideImages?.[0]?.src.includes('clase-07-completa'))
    assert.ok(c7.tasks[0].promptEs.includes('Soy _____ y tengo _____ de edad.'))

    const c53 = getHomeworkForLesson('class-53')!
    assert.ok(c53.slideImages?.[0]?.src.includes('clase-53-tabla-limpia'))

    const c69 = getHomeworkForLesson('class-69')!
    assert.ok(c69.slideImages?.[0]?.src.includes('clase-69-demostrativos'))
    assert.equal(c69.tasks[5].modelAnswer, 'That dress is flawless.')
    const eval69 = evaluateHomeworkSubmission(c69, [
      'This chair is big.',
      'That girl is my sister.',
      'These shoes are too big.',
      'Those books are red.',
      'This coat is too expensive.',
      'That dress is flawless.',
    ])
    assert.equal(eval69.perfect, true)
  })

  it('builds a valid 8-step Profesor Miguel demo tour (with Apuntes, Flashcards & ?demo=1 direct launch) and reversible showcase profile', () => {
    assert.equal(DEMO_STEPS.length, 8)
    const notesStep = DEMO_STEPS.find((step) => step.id === 'notes-guide')
    assert.ok(notesStep, 'Demo tour must include redesigned Apuntes step')
    assert.equal(notesStep.route, '#/topic/pronouns?course=class-1')
    const flashcardsStep = DEMO_STEPS.find((step) => step.id === 'flashcards')
    assert.ok(flashcardsStep, 'Demo tour must include interactive Flashcards step')
    assert.equal(flashcardsStep.route, '#/flashcards')

    assert.equal(isDemoLaunchRequested('?demo=1', '#/'), true)
    assert.equal(isDemoLaunchRequested('', '#/?demo=1'), true)
    assert.equal(isDemoLaunchRequested('', '#/course/class-1?demo=1'), true)
    assert.equal(isDemoLaunchRequested('', '#/'), false)
    assert.equal(
      buildDemoShareUrl('https://gramlab.example.app/', '/'),
      'https://gramlab.example.app/?demo=1',
    )

    const demoProfile = createDemoProfileProgress()
    assert.equal(isCourseProgress(demoProfile), true)
    assert.equal(demoProfile.studentName, 'Prof. Miguel (Demo)')
    assert.equal(getGraduationStatus(demoProfile).basicGraduated, true)
    assert.ok(getPendingMistakes(demoProfile).length >= 1)
    assert.equal(demoProfile.homeworks?.['class-1']?.correct, 6)
    assert.equal(demoProfile.homeworks?.['class-69']?.correct, 6)
  })

  it('provides at least 5 distinct foreground environmental animations per ambience across all 96 stages', () => {
    for (const ambience of ALL_FOREGROUND_AMBIENCES) {
      const props = getForegroundPropsForAmbience(ambience)
      const distinctKinds = countDistinctForegroundAnimationKinds(ambience)
      assert.ok(props.length >= 6, `Ambience ${ambience} should have >= 6 foreground props, got ${props.length}`)
      assert.ok(distinctKinds >= 5, `Ambience ${ambience} must have >= 5 distinct foreground animation types, got ${distinctKinds}`)
      const ids = new Set(props.map((prop) => prop.id))
      assert.equal(ids.size, props.length, `Ambience ${ambience} has duplicate foreground prop IDs`)
      for (const prop of props) {
        assert.ok(prop.left >= 0 && prop.left <= 100, `Prop ${prop.id} left out of bounds`)
        assert.ok(prop.top >= 30 && prop.top <= 96, `Prop ${prop.id} should sit in midground/foreground plane (top=${prop.top})`)
      }
    }

    for (const stage of storyStages) {
      assert.ok(
        countDistinctForegroundAnimationKinds(stage.ambience) >= 5,
        `Stage ${stage.id} (${stage.ambience}) needs >= 5 distinct foreground animations`,
      )
    }
  })

  it('classifies irregular verb patterns, links Apuntes topics to Prof. Miguel classes, and filters Library notes cleanly', () => {
    const verbById = (id: string) => irregularVerbs.find((v) => v.id === id)!
    assert.equal(getVerbPattern(verbById('cut')), 'AAA')
    assert.equal(getVerbPattern(verbById('buy')), 'ABB')
    assert.equal(getVerbPattern(verbById('come')), 'ABA')
    assert.equal(getVerbPattern(verbById('go')), 'ABC')

    assert.ok(filterIrregularVerbs(irregularVerbs, '', 'AAA').length >= 8)
    assert.ok(filterIrregularVerbs(irregularVerbs, 'went', 'ABC').some((v) => v.id === 'go'))
    assert.equal(filterIrregularVerbs(irregularVerbs, 'went', 'AAA').length, 0)

    const pronounsItem = allItems.find((i) => i.id === 'pronouns')!
    const presentSimpleItem = allItems.find((i) => i.id === 'present-simple')!
    assert.equal(hasColorCodedTokens(pronounsItem), false)
    assert.equal(hasColorCodedTokens(presentSimpleItem), false)
    const presentContItem = allItems.find((i) => i.id === 'present-continuous')!
    assert.equal(hasColorCodedTokens(presentContItem), true)

    const pronounClasses = getLessonsForTopic('pronouns')
    assert.ok(pronounClasses.some((c) => c.id === 'class-1'))
    const prepClasses = getLessonsForTopic('prepositions')
    assert.ok(prepClasses.length >= 1)

    const sampleProgress: ProgressRecord = {
      version: 2,
      topics: {
        pronouns: { attempts: 2, correct: 2, completed: true, lastPracticedAt: '2026-01-01T00:00:00.000Z' },
        'present-simple': { attempts: 1, correct: 1, completed: true, lastPracticedAt: '2026-01-01T00:00:00.000Z' },
      },
      notes: {
        pronouns: { text: 'I -> me -> my -> mine', updatedAt: '2026-01-01T00:00:00.000Z' },
      },
    }

    const stats = getLibraryStats(allItems, sampleProgress)
    assert.equal(stats.total, allItems.length)
    assert.equal(stats.completedCount, 2)
    assert.equal(stats.withNotesCount, 1)

    const onlyCompleted = filterLibraryItems(allItems, { status: 'completed', progress: sampleProgress })
    assert.equal(onlyCompleted.length, 2)

    const onlyWithNotes = filterLibraryItems(allItems, { status: 'with-notes', progress: sampleProgress })
    assert.deepEqual(onlyWithNotes.map((i) => i.id), ['pronouns'])

    const a2Future = filterLibraryItems(allItems, { level: 'B2', query: 'will', progress: sampleProgress })
    assert.ok(a2Future.some((i) => i.id === 'future-perfect'))

    // Verify all 12 cells in the tense matrix are complete 'ready' topics with structures & interactive exercises
    const gridIds = Object.values(tenseGrid)
    assert.equal(gridIds.length, 12)
    for (const tenseId of gridIds) {
      const topic = findItem(tenseId)
      assert.ok(topic, `Missing tense topic ${tenseId}`)
      assert.equal(topic.status, 'ready', `Tense ${tenseId} should be ready`)
      assert.ok('structures' in topic && topic.structures.length === 3, `Tense ${tenseId} should have 3 structures`)
      assert.ok(topic.examples.length >= 3, `Tense ${tenseId} should have 3 bilingual examples`)
      assert.ok(topic.exercises.length >= 1, `Tense ${tenseId} should have interactive exercise`)
    }
    assert.equal(masterTensesRows.length, 12)
    assert.equal(allItems.length, 51)
    for (const item of allItems) {
      const hasInteractiveExercise =
        'exercises' in item ? item.exercises.length >= 1 : Boolean(item.exercise)
      assert.equal(hasInteractiveExercise, true, `Apunte ${item.id} must have an interactive exercise`)
    }
    assert.deepEqual(contentIssues, [])
  })

  it('provides valid course and high-frequency flashcards, validates custom words, and orders study queues cleanly', () => {
    assert.ok(courseFlashcards.length >= 70, `Expected >= 70 course flashcards, got ${courseFlashcards.length}`)
    assert.ok(commonFlashcards.length >= 45, `Expected >= 45 common flashcards, got ${commonFlashcards.length}`)

    const seenIds = new Set<string>()
    const validTopics = new Set(allItems.map((i) => i.id))
    for (const card of builtInFlashcards) {
      assert.ok(!seenIds.has(card.id), `Duplicate flashcard ID: ${card.id}`)
      seenIds.add(card.id)
      assert.ok(card.english.trim().length > 0 && card.spanish.trim().length > 0)
      assert.ok(card.exampleEn && card.exampleEs, `Built-in card ${card.id} needs bilingual example`)
      if (card.topicId) {
        assert.ok(validTopics.has(card.topicId), `Flashcard ${card.id} references unknown topic ${card.topicId}`)
      }
      if (card.lessonId) {
        assert.ok(isLessonStopId(card.lessonId), `Flashcard ${card.id} references unknown lesson ${card.lessonId}`)
      }
    }

    // Validation rejects blank fields and duplicates cleanly
    const blankCheck = validateCustomFlashcardInput({ english: '  ', spanish: '' }, builtInFlashcards)
    assert.equal(blankCheck.valid, false)
    if (!blankCheck.valid) {
      assert.ok(blankCheck.errors.english)
      assert.ok(blankCheck.errors.spanish)
    }

    const dupCheck = validateCustomFlashcardInput(
      { english: '  HOWEVER ', spanish: 'sin embargo' },
      builtInFlashcards,
    )
    assert.equal(dupCheck.valid, false)
    if (!dupCheck.valid) {
      assert.ok(dupCheck.errors.duplicate)
    }

    const validCustom = validateCustomFlashcardInput(
      {
        english: '  nevertheless ',
        spanish: ' no obstante ',
        category: '',
        level: 'B1',
        exampleEn: 'It rained; nevertheless, we walked.',
        exampleEs: 'Llovió; no obstante, caminamos.',
      },
      builtInFlashcards,
    )
    assert.equal(validCustom.valid, true)
    assert.ok(validCustom.valid && validCustom.value.category === 'Mi vocabulario')

    const customCard: FlashcardItem = {
      id: 'custom-test-1',
      source: 'custom',
      createdAt: '2026-12-08T00:00:00.000Z',
      ...(validCustom.valid
        ? validCustom.value
        : { english: 'nevertheless', spanish: 'no obstante', category: 'Mi vocabulario', level: 'B1' }),
    }
    assert.equal(isFlashcardItem(customCard), true)
    assert.equal(isFlashcardItem({ ...customCard, source: 'course' }), false)

    const merged = mergeFlashcards(builtInFlashcards, [customCard])
    assert.equal(merged[0].id, customCard.id)
    assert.equal(merged.length, builtInFlashcards.length + 1)

    const progressMap: Record<string, FlashcardProgressEntry> = {
      [courseFlashcards[0].id]: { status: 'mastered', reviews: 2, lastReviewedAt: '2026-12-08T00:00:00.000Z' },
      [commonFlashcards[0].id]: { status: 'learning', reviews: 1, lastReviewedAt: '2026-12-08T00:00:00.000Z' },
    }
    assert.equal(isFlashcardProgressEntry(progressMap[courseFlashcards[0].id]), true)
    assert.equal(isFlashcardProgressEntry({ status: 'mastered', reviews: -1 }), false)

    const stats = getFlashcardStats(merged, progressMap)
    assert.equal(stats.customCount, 1)
    assert.equal(stats.masteredCount, 1)
    assert.equal(stats.learningCount, 1)

    const customOnly = filterFlashcards(merged, { source: 'custom', query: 'no obstante', progress: progressMap })
    assert.deepEqual(customOnly.map((c) => c.id), [customCard.id])
    assert.ok(getFlashcardCategories(merged).includes('Mi vocabulario'))

    const queued = orderStudyQueue([courseFlashcards[0], commonFlashcards[0], customCard], progressMap)
    assert.deepEqual(
      queued.map((c) => c.id),
      [commonFlashcards[0].id, customCard.id, courseFlashcards[0].id],
    )
  })
})
