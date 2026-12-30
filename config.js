window.WILLS_CONFIG = Object.freeze({
  appName: 'Wills Coffee',

  // WILLS MASTER — CORE SYSTEM
  // Dipakai khusus untuk Finance Center + HR Center.
  masterBase: 'https://script.google.com/macros/s/AKfycbwPb8C6LdALHakQbb4anSJRietY7j9yViheXqPmLHcFuYMhby3JlcjZiexAiQ8Uc557/exec',

  // Portal Owner All Outlet — tetap terpisah.
  ownerAllOutletUrl: 'https://script.google.com/macros/s/AKfycbx6RHzh1nJz7BxZeyeaaGyqwFEQ_xeIu8VpLgiUzv3yodfaQcfl73JqyjPxtXZ1S43a9Q/exec',

  // Aplikasi Warehouse (stok, surat jalan, packing). Masuk dengan kata sandi warehouse.
  warehouseUrl: 'https://willscoffee95-collab.github.io/wills-warehouse/',

  outlets: Object.freeze([
    Object.freeze({id:"rb", name:"Pasar Rebo", code:"RB", displayCode:"RB", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbwbT9bXoVNVpCrI93otlDLwrrNxPjoEtn6KrNccVw3v88NTZdSbhUNJ8_cQHhoMxvLm/exec"}),
    Object.freeze({id:"upi", name:"UPI", code:"UPI", displayCode:"UPI", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbyQZ6JoFARl23P0V6r0nXclX71tWBkl8dn90cg7deOS0QuDO9XVAlUo6tsXwcWPXyMXmw/exec"}),
    Object.freeze({id:"tm", name:"Tegal Munjul", code:"TM", displayCode:"TGM", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbyFIv7Rm6lYZevuA-zY5_ZLE2KOrP_Vs4FQ9dthuasutgDjV3YRfH7x3X-0I_7yxy51/exec"}),
    Object.freeze({id:"cikopak", name:"Cikopak", code:"CPK", displayCode:"CPK", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbydPrJ8xRJ13ad0sggMJhJ1d5UzHU6UjFvABf0mGQe7pKrV2dzMQ51wj1lRT9rQ3G58Ug/exec"}),
    Object.freeze({id:"cipaisan", name:"Cipaisan", code:"CPS", displayCode:"CPS", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbyOcJvoJm6CgFc-6Qv7mrAeG2N0FFt9b2XXz1w8iiuJP61I8_xqqcg9TJ9qmAJJE7mEIA/exec"}),
    Object.freeze({id:"bdr", name:"Bunder", code:"BDR", displayCode:"BDR", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbyRumVaVsQlgWb_2kHo2cjCO6mGO1ymANu_ZK7oYXrEnKfNie2ziewLQr_rCppddWxG/exec"}),
    Object.freeze({id:"bip", name:"BIP", code:"BIP", displayCode:"BIP", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbyL-7yaV0fON4INVL__Q_KqjML1850a2pfNEjZX2iVOprVANypUaoiOl7TGsqvujb9W/exec"}),
    Object.freeze({id:"cmp", name:"Campaka", code:"CMP", displayCode:"CMP", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbyThgHTBg6Ek80Jr2FiV6v8M6t1Vd2dyNluU8ldihirxMo0UZIPxkfiKXcaewjeupkn/exec"}),
    Object.freeze({id:"pwr", name:"Pawarengan", code:"PWR", displayCode:"PWR", region:"Cikampek", base:"https://script.google.com/macros/s/AKfycbzQO_eS2U1SA20t8xdDj29NNS8-qdRDMeO3DxjSEgaxnK3sWMNx0UaBEC9H5xY4uNqIgQ/exec"}),
    Object.freeze({id:"snpt", name:"Senopati", code:"SNPT", displayCode:"SNPT", region:"Cikampek", base:"https://script.google.com/macros/s/AKfycbwnYfWx4HZ-3svznbyW5EcVy7y6iS8ahLi_XbJjMCP6Xzrn0QNpUz_VCiAzE03WwecbyQ/exec"}),
    Object.freeze({id:"cko", name:"Cikopo", code:"CKO", displayCode:"CKO", region:"Purwakarta", base:"https://script.google.com/macros/s/AKfycbyli7yQTlouY-7UvvLWLfs724wA-Zw4h2oAa6MfXXOe7AyoGT1HEu4r5gODyVYZqEiB3Q/exec"}),
    Object.freeze({id:"ckbr", name:"Cikbar", code:"CKBR", displayCode:"CKBR", region:"Cikampek", base:"https://script.google.com/macros/s/AKfycbz2rF2Jsk_s8z1xh4sxFvdrS_CNzNXArhad-sGPAZo05nT4xbeFOlGrbQQ1JlNvDCz1/exec"})
  ]),

  investors: Object.freeze({
    investor1: Object.freeze({outletIds:['rb','tm','upi','bip','cko','ckbr','pwr','snpt']}),
    investor2: Object.freeze({outletId:'cikopak'}),
    investor3: Object.freeze({outletId:'cipaisan'})
  }),

  investor1AllOutletUrl: 'https://script.google.com/macros/s/AKfycbwTrqbe2hdMnGGt8noVFI4R6frKtUbLBckVP8LaU-OUHS6SGj2S4wv8XmU_vKXX9fcW/exec'
});
