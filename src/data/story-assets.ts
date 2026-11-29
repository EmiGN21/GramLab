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

// 12 Expansive Wide-Angle 16-bit Nocturnal Urban District Maps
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

import worldTravelMap from '../assets/images/map_world_travel_1795978901058.jpg'
import avatar1 from '../assets/course-night/avatar-1.png'
import avatar2 from '../assets/course-night/avatar-2.png'
import avatar3 from '../assets/course-night/avatar-3.png'
import avatar4 from '../assets/course-night/avatar-4.png'
import miguelPortrait from '../assets/course-night/miguel.png'
import lesson1Art from '../assets/course-pilot/lesson-1.png'
import { expansionStageBackdrops } from './basic-course-expansion'
import type { BackdropKey } from './basic-course-expansion'
import type { AvatarId, CityId, StageId } from './story-logic'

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
}

export const stageSceneImages: Record<StageId, string> = {
  ...backdropImages,
  ...Object.fromEntries(
    Object.entries(expansionStageBackdrops).map(([stageId, key]) => [stageId, backdropImages[key]]),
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
}

export const worldTravelMapImage = worldTravelMap
export const studySkylineImage = nycSkylineScene
export const miguelSprite = miguelPortrait
export const class1LessonArt = lesson1Art

export const avatarSprites: Record<AvatarId, { src: string; name: string }> = {
  'avatar-1': { src: avatar1, name: 'Leo' },
  'avatar-2': { src: avatar2, name: 'Álex' },
  'avatar-3': { src: avatar3, name: 'Maya' },
  'avatar-4': { src: avatar4, name: 'Nora' },
}
