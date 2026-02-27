import p_p1001_midnight from '../assets/products/p1001_midnight.png'
import p_p1001_mint from '../assets/products/p1001_mint.png'
import p_p1001_sand from '../assets/products/p1001_sand.png'
import p_p1002_black from '../assets/products/p1002_black.png'
import p_p1002_white from '../assets/products/p1002_white.png'
import p_p1003_blue from '../assets/products/p1003_blue.png'
import p_p1003_red from '../assets/products/p1003_red.png'
import p_p1004_charcoal from '../assets/products/p1004_charcoal.png'
import p_p1004_cream from '../assets/products/p1004_cream.png'
import p_p1005_graphite from '../assets/products/p1005_graphite.png'
import p_p1005_ice from '../assets/products/p1005_ice.png'
import p_p1006_clear from '../assets/products/p1006_clear.png'
import c_all from '../assets/categories/all.png'
import c_electronics from '../assets/categories/electronics.png'
import c_fashion from '../assets/categories/fashion.png'
import c_home from '../assets/categories/home.png'
import c_sports from '../assets/categories/sports.png'
import u_hero from '../assets/ui/hero.png'
import u_logo from '../assets/ui/logo.png'

const ASSET_MAP = {
  'img:p1001_midnight': p_p1001_midnight,
  'img:p1001_mint': p_p1001_mint,
  'img:p1001_sand': p_p1001_sand,
  'img:p1002_black': p_p1002_black,
  'img:p1002_white': p_p1002_white,
  'img:p1003_blue': p_p1003_blue,
  'img:p1003_red': p_p1003_red,
  'img:p1004_charcoal': p_p1004_charcoal,
  'img:p1004_cream': p_p1004_cream,
  'img:p1005_graphite': p_p1005_graphite,
  'img:p1005_ice': p_p1005_ice,
  'img:p1006_clear': p_p1006_clear,
  'cat:all': c_all,
  'cat:electronics': c_electronics,
  'cat:fashion': c_fashion,
  'cat:home': c_home,
  'cat:sports': c_sports,
  'ui:hero': u_hero,
  'ui:logo': u_logo,
}

export function resolveAsset(token) {
  return ASSET_MAP[String(token || '')] || null
}
