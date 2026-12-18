import test from 'node:test'
import assert from 'node:assert/strict'
import { irregularVerbs } from './verbs'
import { allItems } from './catalog'
import { storyLessons } from './story-logic'
import {
  classifyVerbPattern,
  filterAudiobooks,
  filterExtraVideos,
  filterIrregularVerbs,
  filterTenseRows,
  grammarTenseRows,
  isResourceSectionId,
  miguelAudiobooks,
  miguelExtraVideos,
  resourceHotspots,
} from './resources-data'

test('Resources Backpack — hotspots, verbs, tenses, audiobooks & extras integrity', async (t) => {
  await t.test('exposes 6 interactive backpack hotspots with valid IDs', () => {
    assert.equal(resourceHotspots.length, 6)
    for (const spot of resourceHotspots) {
      assert.equal(isResourceSectionId(spot.id), true)
    }
    assert.equal(isResourceSectionId('nonexistent'), false)
  })

  await t.test('classifies all 100 irregular verbs accurately into AAA / ABB / ABA / ABC', () => {
    assert.equal(irregularVerbs.length, 100)
    const cut = irregularVerbs.find((v) => v.id === 'cut')!
    const buy = irregularVerbs.find((v) => v.id === 'buy')!
    const come = irregularVerbs.find((v) => v.id === 'come')!
    const go = irregularVerbs.find((v) => v.id === 'go')!

    assert.equal(classifyVerbPattern(cut), 'aaa')
    assert.equal(classifyVerbPattern(buy), 'abb')
    assert.equal(classifyVerbPattern(come), 'aba')
    assert.equal(classifyVerbPattern(go), 'abc')

    const totalGrouped =
      filterIrregularVerbs('', 'aaa').length +
      filterIrregularVerbs('', 'abb').length +
      filterIrregularVerbs('', 'aba').length +
      filterIrregularVerbs('', 'abc').length
    assert.equal(totalGrouped, irregularVerbs.length)
  })

  await t.test('filters irregular verbs by English form or Spanish meaning', () => {
    const byPast = filterIrregularVerbs('went', 'all')
    assert.equal(byPast.some((v) => v.id === 'go'), true)

    const bySpanish = filterIrregularVerbs('escribir', 'all')
    assert.equal(bySpanish.some((v) => v.id === 'write'), true)

    const onlyAaaPut = filterIrregularVerbs('put', 'aaa')
    assert.equal(onlyAaaPut.some((v) => v.id === 'put'), true)
    assert.equal(filterIrregularVerbs('went', 'aaa').length, 0)
  })

  await t.test('every grammar tense row links to an existing catalog topic', () => {
    const validIds = new Set(allItems.map((i) => i.id))
    assert.equal(grammarTenseRows.length, 14)
    for (const row of grammarTenseRows) {
      const m = row.topicRoute.match(/^#\/topic\/([^?]+)/)
      assert.ok(m, `Expected topic route for ${row.id}`)
      assert.equal(validIds.has(m[1]), true, `Missing catalog topic ${m[1]} for ${row.id}`)
    }
    assert.equal(
      filterTenseRows('present').length +
        filterTenseRows('past').length +
        filterTenseRows('future').length,
      grammarTenseRows.length,
    )
  })

  await t.test('all 27 official audiobooks & 13 extra videos have valid unique 11-char YouTube IDs matching active lessons', () => {
    const activeLessonVideoIds = new Set(Object.values(storyLessons).map((lesson) => lesson.videoId))

    assert.equal(miguelAudiobooks.length, 27)
    const audioIds = new Set<string>()
    for (const item of miguelAudiobooks) {
      assert.match(item.youtubeId, /^[A-Za-z0-9_-]{11}$/, `Bad YouTube ID on ${item.id}`)
      assert.equal(audioIds.has(item.youtubeId), false, `Duplicate YouTube ID ${item.youtubeId}`)
      assert.equal(activeLessonVideoIds.has(item.youtubeId), true, `Audiobook ${item.id} (${item.youtubeId}) not mapped in storyLessons`)
      audioIds.add(item.youtubeId)
    }
    assert.equal(filterAudiobooks('harry-potter').length, 8)
    assert.ok(filterAudiobooks('A1–A2').length >= 6)
    assert.ok(filterAudiobooks('B1–B2').length >= 10)
    assert.ok(filterAudiobooks('C1–C2').length >= 5)

    assert.equal(miguelExtraVideos.length, 13)
    const extraIds = new Set<string>()
    for (const item of miguelExtraVideos) {
      assert.match(item.youtubeId, /^[A-Za-z0-9_-]{11}$/, `Bad extra YouTube ID on ${item.id}`)
      assert.equal(extraIds.has(item.youtubeId), false, `Duplicate extra YouTube ID ${item.youtubeId}`)
      assert.equal(activeLessonVideoIds.has(item.youtubeId), true, `Extra video ${item.id} (${item.youtubeId}) not mapped in storyLessons`)
      extraIds.add(item.youtubeId)
    }
    assert.equal(filterExtraVideos('music').length, 3)
  })
})
