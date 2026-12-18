import nycStreetScene from '../assets/course-night/nyc-night.webp'
import nycSkylineScene from '../assets/course-night/nyc-study.webp'
import nycCafeScene from '../assets/images/scene_nyc_cafe_interior_1795975122650.jpg'
import nycParkScene from '../assets/images/scene_nyc_central_park_1795975124275.jpg'
import nycMidtownScene from '../assets/images/scene_nyc_midtown_plaza_1795975128131.jpg'
import nycSubwayScene from '../assets/images/scene_nyc_subway_interior_1795978889191.jpg'
import nycSohoScene from '../assets/images/scene_nyc_soho_gallery_1795978893173.jpg'
import nycGrandHallScene from '../assets/images/scene_nyc_grand_hall_1795975132700.jpg'
import nycRooftopScene from '../assets/images/scene_nyc_rooftop_skyline_1795978894029.jpg'
import sfBayScene from '../assets/images/scene_sf_bay_street_1795975133597.jpg'
import sfBakeryScene from '../assets/images/scene_sf_bakery_interior_1795978897705.jpg'
import londonLaneScene from '../assets/images/scene_london_lane_1795975134067.jpg'

// 4 Regional + 12 City, Street-Art & Neighborhood Nocturnal Pixel-Art Stage Backdrops
import tropicalWaterfrontScene from '../assets/images/scene_tropical_waterfront_1795997206837.jpg'
import northernSkylineScene from '../assets/images/scene_northern_skyline_1795997209317.jpg'
import celticOldtownScene from '../assets/images/scene_celtic_oldtown_1795997211008.jpg'
import singaporeGardensScene from '../assets/images/scene_singapore_gardens_1795997211314.jpg'
import miamiOceanScene from '../assets/images/scene_miami_ocean_drive_1796006653182.jpg'
import chicagoLoopScene from '../assets/images/scene_chicago_loop_jazz_1796006654819.jpg'
import laBoulevardScene from '../assets/images/scene_la_hollywood_pier_1796006656964.jpg'
import edinburghMileScene from '../assets/images/scene_edinburgh_royal_mile_1796006658795.jpg'
import sydneyHarbourScene from '../assets/images/scene_sydney_opera_harbour_1796006659083.jpg'
import capetownBoKaapScene from '../assets/images/scene_capetown_bo_kaap_1796006660323.jpg'
import torontoKensingtonScene from '../assets/images/scene_toronto_kensington_1796026601089.jpg'
import vancouverGastownScene from '../assets/images/scene_vancouver_gastown_1796026602539.jpg'
import dublinTempleScene from '../assets/images/scene_dublin_temple_bar_1796026603851.jpg'
import aucklandPonsonbyScene from '../assets/images/scene_auckland_ponsonby_1796026605029.jpg'
import urbanMuralsScene from '../assets/images/scene_urban_murals_alley_1796026607859.jpg'
import cozyTownScene from '../assets/images/scene_cozy_town_square_1796026608351.jpg'

// 14 Expansive Wide-Angle 16-bit Nocturnal Urban District Maps
import nycCityDistrictMap from '../assets/images/map_nyc_city_district_1795985044678.jpg'
import miamiCityDistrictMap from '../assets/images/map_miami_district_1795990629093.jpg'
import torontoCityDistrictMap from '../assets/images/map_toronto_district_1795990630872.jpg'
import chicagoCityDistrictMap from '../assets/images/map_chicago_district_1795990632901.jpg'
import laCityDistrictMap from '../assets/images/map_la_district_1795990634268.jpg'
import sfExpandedDistrictMap from '../assets/images/map_sf_expanded_district_1795990637142.jpg'
import vancouverCityDistrictMap from '../assets/images/map_vancouver_district_1795990636256.jpg'
import dublinCityDistrictMap from '../assets/images/map_dublin_district_1795990720499.jpg'
import londonExpandedDistrictMap from '../assets/images/map_london_expanded_district_1795990723228.jpg'
import edinburghCityDistrictMap from '../assets/images/map_edinburgh_district_1795990726047.jpg'
import capetownCityDistrictMap from '../assets/images/map_capetown_district_1795990727031.jpg'
import sydneyCityDistrictMap from '../assets/images/map_sydney_district_1795990727784.jpg'
import aucklandCityDistrictMap from '../assets/images/map_auckland_district_1795997202917.jpg'
import singaporeCityDistrictMap from '../assets/images/map_singapore_district_1795997205539.jpg'
import maltaCityDistrictMap from '../assets/images/map_malta_district_1797402465457.jpg'
import hongkongCityDistrictMap from '../assets/images/map_hongkong_district_1797402465492.jpg'
import maltaVallettaScene from '../assets/images/scene_malta_valletta_1797402467950.jpg'
import hongkongVictoriaScene from '../assets/images/scene_hongkong_victoria_1797402467924.jpg'

import worldTravelMap from '../assets/images/map_world_travel_1795978901058.jpg'
import avatar1 from '../assets/course-night/avatar-1.png'
import avatar2 from '../assets/course-night/avatar-2.png'
import avatar3 from '../assets/course-night/avatar-3.png'
import avatar4 from '../assets/course-night/avatar-4.png'
import miguelPortrait from '../assets/course-night/miguel.png'
import miguelPoseWave from '../assets/images/miguel_pose_wave_1796151454521.jpg'
import miguelPoseExplain from '../assets/images/miguel_pose_explain_1796151574622.jpg'
import miguelPoseBook from '../assets/images/miguel_pose_book_1796151572183.jpg'
import miguelPoseThink from '../assets/images/miguel_pose_think_1796151577028.jpg'
import miguelPoseHeadphones from '../assets/images/miguel_pose_headphones_1796151575960.jpg'
import lesson1Art from '../assets/course-pilot/lesson-1.png'
import { expansionStageBackdrops } from './basic-course-expansion'
import type { BackdropKey } from './basic-course-expansion'
import { advancedStageBackdrops } from './advanced-course-expansion'
import { immersionStageBackdrops } from './immersion-course-expansion'
import type { AvatarId, CityId, StageId } from './story-logic'
import type { MiguelPoseId } from './miguel-coach-logic'

const backdropImages: Record<BackdropKey, string> = {
  'nyc-street': nycStreetScene,
  'nyc-cafe': nycCafeScene,
  'nyc-park': nycParkScene,
  'nyc-midtown': nycMidtownScene,
  'nyc-subway': nycSubwayScene,
  'nyc-soho': nycSohoScene,
  'nyc-grand-hall': nycGrandHallScene,
  'nyc-rooftop': nycRooftopScene,
  'sf-bay': sfBayScene,
  'sf-bakery': sfBakeryScene,
  'london-lane': londonLaneScene,
  'tropical-waterfront': tropicalWaterfrontScene,
  'northern-skyline': northernSkylineScene,
  'celtic-oldtown': celticOldtownScene,
  'singapore-gardens': singaporeGardensScene,
  'miami-ocean': miamiOceanScene,
  'chicago-loop': chicagoLoopScene,
  'la-boulevard': laBoulevardScene,
  'edinburgh-mile': edinburghMileScene,
  'sydney-harbour': sydneyHarbourScene,
  'capetown-bokaap': capetownBoKaapScene,
  'toronto-kensington': torontoKensingtonScene,
  'vancouver-gastown': vancouverGastownScene,
  'dublin-temple': dublinTempleScene,
  'auckland-ponsonby': aucklandPonsonbyScene,
  'urban-murals': urbanMuralsScene,
  'cozy-town': cozyTownScene,
  'malta-valletta': maltaVallettaScene,
  'hongkong-victoria': hongkongVictoriaScene,
}

export const stageSceneImages: Record<StageId, string> = {
  ...backdropImages,
  ...Object.fromEntries(
    Object.entries(expansionStageBackdrops).map(([stageId, key]) => [stageId, backdropImages[key]]),
  ),
  ...Object.fromEntries(
    Object.entries(advancedStageBackdrops).map(([stageId, key]) => [stageId, backdropImages[key]]),
  ),
  ...Object.fromEntries(
    Object.entries(immersionStageBackdrops).map(([stageId, key]) => [stageId, backdropImages[key]]),
  ),
}

export const cityOverworldImages: Record<CityId, string> = {
  nyc: nycCityDistrictMap,
  miami: miamiCityDistrictMap,
  toronto: torontoCityDistrictMap,
  chicago: chicagoCityDistrictMap,
  la: laCityDistrictMap,
  sf: sfExpandedDistrictMap,
  vancouver: vancouverCityDistrictMap,
  dublin: dublinCityDistrictMap,
  london: londonExpandedDistrictMap,
  edinburgh: edinburghCityDistrictMap,
  capetown: capetownCityDistrictMap,
  sydney: sydneyCityDistrictMap,
  auckland: aucklandCityDistrictMap,
  singapore: singaporeCityDistrictMap,
  malta: maltaCityDistrictMap,
  hongkong: hongkongCityDistrictMap,
}

export const worldTravelMapImage = worldTravelMap
export const studySkylineImage = nycSkylineScene
export const miguelSprite = miguelPortrait
export const miguelPoses: Record<MiguelPoseId, string> = {
  wave: miguelPoseWave,
  explain: miguelPoseExplain,
  book: miguelPoseBook,
  think: miguelPoseThink,
  headphones: miguelPoseHeadphones,
}
export const class1LessonArt = lesson1Art

export const avatarSprites: Record<AvatarId, { src: string; name: string }> = {
  'avatar-1': { src: avatar1, name: 'Leo' },
  'avatar-2': { src: avatar2, name: 'Álex' },
  'avatar-3': { src: avatar3, name: 'Maya' },
  'avatar-4': { src: avatar4, name: 'Nora' },
}
