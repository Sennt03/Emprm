
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-2WASRV7M.js"
    ],
    "redirectTo": "/auth/login",
    "route": "/auth"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-2WASRV7M.js",
      "chunk-OSFJ3AOZ.js",
      "chunk-KX72R65T.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js"
    ],
    "route": "/auth/login"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-2WASRV7M.js"
    ],
    "redirectTo": "/auth/login",
    "route": "/auth/**"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js"
    ],
    "route": "/panel"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-GHYZJHLR.js",
      "chunk-FV5K3ZJC.js"
    ],
    "route": "/panel/profile"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-4ERNSHRD.js",
      "chunk-FV5K3ZJC.js",
      "chunk-CP3PK7UH.js",
      "chunk-G3TGYHCS.js",
      "chunk-KX72R65T.js"
    ],
    "route": "/panel/users"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-ZOCGRDQL.js",
      "chunk-JXJHMQBP.js",
      "chunk-5J5K3S7Q.js",
      "chunk-QL5IHC6Z.js",
      "chunk-CP3PK7UH.js",
      "chunk-G3TGYHCS.js"
    ],
    "route": "/panel/categories"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-YFUNEF3E.js",
      "chunk-LC4FGHOE.js",
      "chunk-LQCJWDTU.js",
      "chunk-AIAQNSKE.js",
      "chunk-KX72R65T.js"
    ],
    "route": "/panel/categories/import"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-6ZXM2E7L.js",
      "chunk-5J5K3S7Q.js",
      "chunk-KX72R65T.js"
    ],
    "route": "/panel/media"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-3KH532B7.js",
      "chunk-4GILORHF.js",
      "chunk-QULAZEPS.js",
      "chunk-QL5IHC6Z.js",
      "chunk-CP3PK7UH.js",
      "chunk-G3TGYHCS.js"
    ],
    "route": "/panel/products"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-6XYV4ICK.js",
      "chunk-QULAZEPS.js",
      "chunk-JXJHMQBP.js",
      "chunk-5J5K3S7Q.js",
      "chunk-QL5IHC6Z.js",
      "chunk-KX72R65T.js"
    ],
    "route": "/panel/products/new"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-YFUNEF3E.js",
      "chunk-LC4FGHOE.js",
      "chunk-LQCJWDTU.js",
      "chunk-AIAQNSKE.js",
      "chunk-KX72R65T.js"
    ],
    "route": "/panel/products/import"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-77PUSJQ6.js",
      "chunk-LC4FGHOE.js",
      "chunk-AIAQNSKE.js",
      "chunk-KX72R65T.js"
    ],
    "route": "/panel/products/images/import"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-6XYV4ICK.js",
      "chunk-QULAZEPS.js",
      "chunk-JXJHMQBP.js",
      "chunk-5J5K3S7Q.js",
      "chunk-QL5IHC6Z.js",
      "chunk-KX72R65T.js"
    ],
    "route": "/panel/products/*/edit"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-BY6WO2Z4.js",
      "chunk-LQCJWDTU.js",
      "chunk-AIAQNSKE.js"
    ],
    "route": "/panel/import"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-AUZY4AHH.js",
      "chunk-LC4FGHOE.js",
      "chunk-LQCJWDTU.js",
      "chunk-AIAQNSKE.js",
      "chunk-G3TGYHCS.js"
    ],
    "route": "/panel/import/history"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js",
      "chunk-D2BQSSAO.js",
      "chunk-LC4FGHOE.js",
      "chunk-LQCJWDTU.js",
      "chunk-AIAQNSKE.js",
      "chunk-G3TGYHCS.js"
    ],
    "route": "/panel/import/jobs/*"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-4YOYZHAM.js",
      "chunk-UO7VFFY4.js",
      "chunk-M7BNOOVY.js",
      "chunk-EJNHXCK7.js"
    ],
    "redirectTo": "/panel",
    "route": "/panel/**"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-PASM5DXB.js",
      "chunk-UCM6TQZJ.js",
      "chunk-EXZUYHEF.js",
      "chunk-CEV22OAY.js"
    ],
    "route": "/catalogo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-JHA7SSKW.js",
      "chunk-STJE2KCJ.js",
      "chunk-EXZUYHEF.js",
      "chunk-H5MBM42I.js"
    ],
    "route": "/categoria/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-NSYXSLGK.js",
      "chunk-EXZUYHEF.js"
    ],
    "route": "/producto/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-L6LJYUN7.js",
      "chunk-EXZUYHEF.js"
    ],
    "route": "/orden/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-U6KOO7X7.js",
      "chunk-3JYRHSNX.js",
      "chunk-CEV22OAY.js",
      "chunk-H5MBM42I.js"
    ],
    "route": "/historia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-QPNXMMSF.js",
      "chunk-3JYRHSNX.js",
      "chunk-CEV22OAY.js",
      "chunk-H5MBM42I.js"
    ],
    "route": "/resenas"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-7WDKRBIA.js",
      "chunk-CEV22OAY.js",
      "chunk-H5MBM42I.js"
    ],
    "route": "/redes"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-PREKWPTE.js",
      "chunk-CEV22OAY.js",
      "chunk-EJNHXCK7.js"
    ],
    "route": "/datos-envio"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js",
      "chunk-YZG3BH5S.js",
      "chunk-CEV22OAY.js",
      "chunk-H5MBM42I.js"
    ],
    "route": "/tiendas"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6VM2WYIQ.js",
      "chunk-WGYXMIBP.js",
      "chunk-VJYTTEGI.js",
      "chunk-XLB7FBS6.js",
      "chunk-4GILORHF.js",
      "chunk-UO7VFFY4.js"
    ],
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 23229, hash: '0e37697120fbf200b5bd7a908eec977f37ca1299c5658572a3b4db46e6dacce0', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15349, hash: 'f404ecc487c7d668b02b8085cae3057418bdd357d551e938caa190a7bae96476', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-AFAMJ2SG.css': {size: 9589, hash: '0Pw1iMQAL/4', text: () => import('./assets-chunks/styles-AFAMJ2SG_css.mjs').then(m => m.default)}
  },
};
