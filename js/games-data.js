// Data for the daily mini-games.
window.GAMES_DATA = {
  // Palabra: daily 5-letter Spanish word. [word, English]
  palabra: [
    ["PLAYA","beach"],["MUNDO","world"],["COCHE","car"],["LIBRO","book"],["NOCHE","night"],["FUEGO","fire"],
    ["CIELO","sky"],["PLATA","silver"],["BOLSA","stock market / bag"],["DATOS","data"],["DEUDA","debt"],["RENTA","income / rent"],
    ["VALOR","value"],["LUNES","Monday"],["MARZO","March"],["ABRIL","April"],["JUNIO","June"],["JULIO","July"],
    ["VERDE","green"],["NEGRO","black"],["LECHE","milk"],["CARNE","meat"],["ARROZ","rice"],["HUEVO","egg"],
    ["QUESO","cheese"],["FRUTA","fruit"],["PAPEL","paper"],["SILLA","chair"],["CALLE","street"],["PUNTO","point"],
    ["TARDE","afternoon / late"],["CAMPO","countryside / field"],["MONTE","mountain"],["NIEVE","snow"],["LLAVE","key"],["PADRE","father"],
    ["MADRE","mother"],["PRIMO","cousin"],["AMIGO","friend"],["GENTE","people"],["BANCO","bank"],["CUOTA","share / quota"],
    ["PLAZO","deadline / term"],["VENTA","sale"],["CARGO","position / charge"],["FONDO","fund / bottom"],["GASTO","expense"],["LOGRO","achievement"],
    ["COMER","to eat"],["BEBER","to drink"],["VIVIR","to live"],["ABRIR","to open"],["SALIR","to go out"],["PODER","to be able / power"],
    ["SABER","to know"],["TENER","to have"],["HACER","to do / make"],["DECIR","to say"],["VENIR","to come"],["JUGAR","to play"],
    ["NADAR","to swim"],["MIRAR","to look"],["TOMAR","to take"],["DEJAR","to leave / let"],["PAGAR","to pay"],["CREER","to believe"],
    ["FELIZ","happy"],["LISTO","ready / clever"],["LENTO","slow"],["FACIL","easy"],["CLARO","clear / of course"],["CORTO","short"],
    ["LARGO","long"],["JOVEN","young"],["GRAVE","serious"],["DULCE","sweet"],["SUCIO","dirty"],["RUIDO","noise"],
    ["SUEÑO","dream / sleepiness"],["MUJER","woman"],["CABLE","cable"],["VUELO","flight"],["MAPAS","maps"],
    ["CARTA","letter"],["PERRO","dog"],["GATOS","cats"],["RELOJ","watch / clock"],["PLATO","dish / plate"],["VIAJE","trip"]
  ].filter(function (p) { return p.length === 2 && p[0].length === 5; }),

  // Clusters: find four groups of four. Fallback pool (the daily news job can provide a fresh one).
  clusters: [
    [["Bank product groups", ["M&A", "ECM", "DCM", "LevFin"]], ["Transformer parts", ["Attention", "LayerNorm", "Residual", "MLP"]], ["Safe havens", ["Gold", "Yen", "Swiss franc", "Treasuries"]], ["Spanish 'yo-go' verbs", ["Tengo", "Hago", "Pongo", "Salgo"]]],
    [["Valuation multiples", ["P/E", "EV/EBITDA", "P/B", "EV/Sales"]], ["Optimisers", ["Adam", "SGD", "AdamW", "RMSprop"]], ["Stock indices", ["FTSE", "Nikkei", "DAX", "CAC"]], ["Irregular subjunctives", ["Dé", "Vaya", "Sea", "Sepa"]]],
    [["Balance sheet items", ["Goodwill", "Inventory", "Receivables", "Payables"]], ["Sampling methods", ["Greedy", "Top-k", "Top-p", "Temperature"]], ["Central banks", ["Fed", "ECB", "BoE", "BoJ"]], ["'Por' expressions", ["Por fin", "Por eso", "Por supuesto", "Por lo menos"]]],
    [["Buy-side firms", ["Hedge fund", "Pension fund", "Private equity", "Endowment"]], ["Post-training methods", ["RLHF", "DPO", "SFT", "RLAIF"]], ["Commodities", ["Brent", "WTI", "Copper", "Wheat"]], ["Spanish idiom key words", ["Clavo", "Pata", "Nubes", "Pelo"]]],
    [["LBO value levers", ["Deleveraging", "EBITDA growth", "Multiple expansion", "Dividend recap"]], ["Parallelism types", ["Data", "Tensor", "Pipeline", "Expert"]], ["Bond terms", ["Coupon", "Duration", "Yield", "Spread"]], ["Irregular participles", ["Hecho", "Dicho", "Visto", "Puesto"]]],
    [["Macro releases", ["CPI", "Payrolls", "PMI", "GDP"]], ["Activation functions", ["ReLU", "GELU", "Sigmoid", "Tanh"]], ["Derivatives", ["Future", "Option", "Swap", "Forward"]], ["Spanish connectors", ["Sin embargo", "Además", "Aunque", "Por lo tanto"]]],
    [["M&A documents", ["Teaser", "NDA", "CIM", "SPA"]], ["Tokenization words", ["BPE", "Vocab", "Merge", "Byte"]], ["Elite boutiques", ["Evercore", "Lazard", "Centerview", "PJT"]], ["Spanish fillers", ["Pues", "Vale", "O sea", "A ver"]]],
    [["Income statement lines", ["Revenue", "COGS", "EBIT", "Net income"]], ["Interpretability", ["SAE", "Circuit", "Feature", "Steering"]], ["Currencies", ["Euro", "Peso", "Rupee", "Won"]], ["Stem-changing 'yo' forms", ["Quiero", "Puedo", "Duermo", "Pido"]]]
  ]
};
