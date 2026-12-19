// Spanish course: starts at A2–B1, builds to advanced phrases.
// Question formats:
//  ["mc", prompt, options, answerIndex, explain, code?]
//  ["tf", statement, true|false, explain]
//  ["type", prompt, [accepted answers], explain]
//  ["build", prompt, "answer sentence", "distractor words", explain]
//  ["match", prompt, [[left,right] x4]]
window.COURSE_ES = {
  id: "es", name: "Spanish", short: "Español", color: "#FF7A3D", dark: "#C4501A", soft: "#FFE6D8", icon: "🇪🇸",
  units: [
    { t: "Core grammar warm-up", d: "Ser/estar, irregulars, gustar", lessons: [
      { t: "Ser vs estar", teach: [
        ["Two verbs for 'to be'", "<b>SER</b> = what something <i>is</i>: identity, origin, profession, time, events.<br><b>ESTAR</b> = how/where something <i>is</i>: location, condition, emotion, -ing actions."],
        ["Meaning flips", "<b>ser listo</b> clever · <b>estar listo</b> ready<br><b>ser aburrido</b> boring · <b>estar aburrido</b> bored<br><b>ser rico</b> rich · <b>estar rico</b> tasty<br>⚠️ Events take <b>ser</b> even for location: <i>La fiesta es en mi casa.</i>"]],
        q: [
          ["mc", "Mi hermano ___ médico.", ["es", "está"], 0, "Profession → ser."],
          ["mc", "¿Dónde ___ el banco?", ["es", "está"], 1, "Location of a thing → estar."],
          ["mc", "La reunión ___ en la sala 3.", ["es", "está"], 0, "Trap! Location of an EVENT → ser."],
          ["mc", "Esta sopa ___ muy rica.", ["es", "está"], 1, "estar rico = tastes good (right now)."],
          ["tf", "'Estoy aburrido' means 'I am boring'.", false, "Estoy aburrido = I'm bored. Soy aburrido = I'm boring."],
          ["type", "Translate: The coffee is cold.", ["el café está frío", "el cafe esta frio"], "Temporary condition → estar."],
          ["build", "We are ready.", "Estamos listos", "Somos son listo", "estar listo = ready."],
          ["mc", "Hoy ___ martes.", ["es", "está"], 0, "Days/dates/time → ser."]
        ] },
      { t: "Present irregulars", teach: [
        ["The 'yo-go' verbs", "tener → <b>tengo</b> · hacer → <b>hago</b> · poner → <b>pongo</b> · salir → <b>salgo</b> · decir → <b>digo</b> · venir → <b>vengo</b> · traer → <b>traigo</b>"],
        ["Stem changers (the boot)", "e→ie: qu<b>ie</b>ro, p<b>ie</b>nso · o→ue: p<b>ue</b>do, d<b>ue</b>rmo · e→i: p<b>i</b>do<br>No change in <b>nosotros/vosotros</b>: queremos, podemos."]],
        q: [
          ["mc", "Yo ___ (hacer) ejercicio cada mañana.", ["hago", "hazo", "haco"], 0, "hacer → hago."],
          ["mc", "Nosotros ___ (poder) venir mañana.", ["puedemos", "podemos", "pudemos"], 1, "Nosotros sits outside the boot: no stem change."],
          ["type", "Yo ___ (salir) a las ocho.", ["salgo"], "salir → salgo (yo-go verb)."],
          ["mc", "Ella ___ (pedir) un café.", ["pede", "pide", "pida"], 1, "e→i stem change: pide."],
          ["match", "Match the 'yo' form", [["tener", "tengo"], ["decir", "digo"], ["poner", "pongo"], ["traer", "traigo"]]],
          ["tf", "'Nosotros dormimos' is correct.", true, "No o→ue change for nosotros."],
          ["build", "I think that she wants to come.", "Pienso que ella quiere venir", "pensamos quieres viene", "pensar → pienso, querer → quiere."]
        ] },
      { t: "Gustar & friends", teach: [
        ["Backwards verbs", "With <b>gustar</b> the thing liked is the subject:<br><i>Me gusta el café</i> · <i>Me gust<b>an</b> los libros</i><br>Pronouns: me, te, le, nos, os, les. Add <i>a mí / a él</i> for emphasis."],
        ["Same pattern", "encantar (love) · interesar · importar · molestar (bother) · faltar (be missing) · doler (hurt)"]],
        q: [
          ["mc", "A mis padres ___ viajar.", ["le gusta", "les gusta", "les gustan"], 1, "Plural people → les; an infinitive → singular gusta."],
          ["mc", "Me ___ los ojos.", ["duele", "duelen", "dolen"], 1, "Plural subject (los ojos) → duelen."],
          ["type", "Translate: I love this city. (use encantar)", ["me encanta esta ciudad"], "encantar works like gustar."],
          ["mc", "¿Te ___ las finanzas?", ["interesa", "interesan", "interesas"], 1, "las finanzas is plural → interesan."],
          ["tf", "'Yo gusto el chocolate' is correct.", false, "It's 'Me gusta el chocolate'."],
          ["build", "We are missing two pages.", "Nos faltan dos páginas", "falta nosotros faltamos", "faltar: the missing things are the subject."]
        ] }
    ] },
    { t: "The two pasts", d: "Preterite, imperfect and when to use each", lessons: [
      { t: "Preterite", teach: [
        ["Finished actions", "-ar: hablé, hablaste, habló, hablamos, hablasteis, hablaron<br>-er/-ir: comí, comiste, comió, comimos, comisteis, comieron"],
        ["Must-know irregulars", "ser/ir: <b>fui, fuiste, fue, fuimos, fueron</b><br>tener <b>tuve</b> · estar <b>estuve</b> · hacer <b>hice/hizo</b> · poder <b>pude</b> · poner <b>puse</b> · venir <b>vine</b> · decir <b>dije/dijeron</b><br>Spelling: busqué, llegué, empecé"]],
        q: [
          ["mc", "Ayer yo ___ (llegar) tarde.", ["llegé", "llegué", "llegó"], 1, "-gar → -gué in yo to keep the hard g."],
          ["type", "Ella ___ (hacer) la tarea.", ["hizo"], "hacer → hizo (z keeps the sound)."],
          ["mc", "Ellos ___ (decir) la verdad.", ["dijieron", "dijeron", "decieron"], 1, "j-stem preterites drop the i: dijeron, trajeron."],
          ["match", "Match the preterite (yo)", [["estar", "estuve"], ["poder", "pude"], ["poner", "puse"], ["venir", "vine"]]],
          ["tf", "In 'Fui al mercado', fui comes from 'ir'.", true, "ser and ir share preterite forms; context decides."],
          ["build", "We went to Madrid last year.", "Fuimos a Madrid el año pasado", "íbamos fue", "Completed trip → preterite."]
        ] },
      { t: "Imperfect", teach: [
        ["Background & habits", "-ar: habl<b>aba</b>, -abas, -aba, -ábamos, -aban<br>-er/-ir: com<b>ía</b>, -ías, -ía, -íamos, -ían"],
        ["Only 3 irregulars", "ser → <b>era</b> · ir → <b>iba</b> · ver → <b>veía</b><br>Use for: habits (used to), descriptions, time & age, ongoing scenes."]],
        q: [
          ["mc", "De niño, ___ (jugar) al fútbol todos los días.", ["jugué", "jugaba", "jugó"], 1, "Habit in the past → imperfect."],
          ["type", "Nosotros ___ (ir) a la playa cada verano.", ["íbamos", "ibamos"], "ir → iba, íbamos."],
          ["mc", "___ las tres de la tarde.", ["Fueron", "Eran", "Estaban"], 1, "Telling time in the past → imperfect of ser."],
          ["tf", "'Veía' is the imperfect of 'ver'.", true, "One of only three irregulars."],
          ["build", "She was tired and it was raining.", "Ella estaba cansada y llovía", "estuvo llovió era", "Scene-setting → imperfect."]
        ] },
      { t: "Preterite vs imperfect", teach: [
        ["The rule of thumb", "<b>Imperfect</b> = the scene, the movie playing.<br><b>Preterite</b> = the event that happens in it.<br><i>Leía cuando sonó el teléfono.</i>"],
        ["Verbs that change meaning", "conocí <b>met</b> / conocía knew<br>supe <b>found out</b> / sabía knew<br>quise <b>tried</b> / no quise <b>refused</b><br>pude <b>managed</b> / podía was able"]],
        q: [
          ["mc", "Yo ___ un libro cuando mi madre ___.", ["leí / llamaba", "leía / llamó", "leía / llamaba"], 1, "Ongoing background (leía) interrupted by an event (llamó)."],
          ["mc", "Anoche ___ a María en una fiesta. (I met)", ["conocía", "conocí"], 1, "Preterite of conocer = met for the first time."],
          ["tf", "'Supe la noticia' means 'I found out the news'.", true, "Preterite of saber = found out."],
          ["mc", "No ___ ir. (I refused to go)", ["quería", "quise"], 1, "No quise = refused."],
          ["type", "Translate: It was sunny when we arrived.", ["hacía sol cuando llegamos"], "Weather background → hacía; arrival event → llegamos."],
          ["mc", "Siempre ___ temprano, pero ese día ___ tarde.", ["me levanté / me levantaba", "me levantaba / me levanté"], 1, "Habit vs one-off event."]
        ] }
    ] },
    { t: "Pronouns like a native", d: "lo/le/se, reflexives, accidental se", lessons: [
      { t: "Object pronouns", teach: [
        ["Direct & indirect", "Direct: lo, la, los, las · Indirect: me, te, le, nos, os, les<br>Order: <b>indirect before direct</b>: <i>Te lo doy.</i>"],
        ["le + lo = se lo", "le/les become <b>se</b> before lo/la/los/las: <i>Le doy el libro → <b>Se lo</b> doy.</i><br>Placement: before a conjugated verb, or attached: <i>Voy a dártelo · Dímelo</i>"]],
        q: [
          ["mc", "¿Tienes el informe? — Sí, ___ tengo.", ["la", "lo", "le"], 1, "el informe → lo."],
          ["mc", "Le doy el libro a Juan → ___ doy.", ["Le lo", "Se lo", "Lo le"], 1, "le + lo → se lo."],
          ["type", "¿Me das las llaves? — Sí, te ___ doy.", ["las"], "las llaves → las."],
          ["mc", "'Give it to me!' (tú)", ["Me lo da", "Dámelo", "Lo me da"], 1, "Affirmative commands attach pronouns: Dá + me + lo."],
          ["tf", "'Voy a decírselo' and 'Se lo voy a decir' are both correct.", true, "With infinitives you can attach or place before."],
          ["build", "I am going to send it to them.", "Se lo voy a enviar", "les le envío", "les + lo → se lo."]
        ] },
      { t: "Reflexives & 'se'", teach: [
        ["Reflexive & reciprocal", "<i>me levanto</i> I get up · <i>nos vemos</i> we see each other<br>Meaning shifts: ir/<b>irse</b> (leave) · dormir/<b>dormirse</b> (fall asleep) · quedar/<b>quedarse</b> (stay)"],
        ["Impersonal & 'oops' se", "<i>Aquí se habla español</i> = Spanish is spoken here<br>Accidents: <i><b>Se me</b> olvidó</i> (I forgot), <i>se me cayó</i> (I dropped it), <i>se nos acabó</i>"]],
        q: [
          ["mc", "___ olvidaron las llaves. (I forgot)", ["Me se", "Se me", "Se lo"], 1, "Order is always se + me."],
          ["mc", "Aquí ___ español.", ["se habla", "habla se", "se hablan"], 0, "Impersonal se + singular (español)."],
          ["mc", "'Me voy' means…", ["I go", "I'm leaving", "I see myself"], 1, "irse = to leave."],
          ["type", "Translate: We see each other every day.", ["nos vemos todos los días", "nos vemos todos los dias"], "Reciprocal nos."],
          ["tf", "'Se me rompió el vaso' suggests it broke accidentally.", true, "The 'no-fault' se."]
        ] }
    ] },
    { t: "Por, para & connectors", d: "The prepositions everyone mixes up", lessons: [
      { t: "Por vs para", teach: [
        ["PARA → target", "destination · purpose (to/in order to) · deadline · recipient · employer · opinion<br><i>Estudio para ser banquero. Trabajo para un banco. Es para el viernes.</i>"],
        ["POR → cause/route", "reason · exchange · duration · through · means · per · on behalf of<br><i>Gracias por todo. Pagué 20€ por la cena. 100 km por hora.</i>"]],
        q: [
          ["mc", "Estudio ___ ser banquero.", ["por", "para"], 1, "Purpose → para."],
          ["mc", "Gracias ___ todo.", ["por", "para"], 0, "Reason/exchange → por."],
          ["mc", "Trabajo ___ un banco de inversión.", ["por", "para"], 1, "Employer → para."],
          ["mc", "El informe es ___ el viernes.", ["por", "para"], 1, "Deadline → para."],
          ["mc", "Caminamos ___ el parque.", ["por", "para"], 0, "Through/along → por."],
          ["match", "Fixed expressions", [["por fin", "finally"], ["por eso", "that's why"], ["por lo menos", "at least"], ["para siempre", "forever"]]],
          ["tf", "'Para mí, es caro' means 'In my opinion, it's expensive'.", true, "Opinion → para."]
        ] },
      { t: "Connectors that sound smart", teach: [
        ["Linking ideas", "sin embargo <b>however</b> · por lo tanto <b>therefore</b> · además <b>moreover</b> · en cambio <b>on the other hand</b> · de hecho <b>in fact</b> · es decir <b>that is</b>"],
        ["Contrast", "aunque <b>although</b> · a pesar de (que) <b>despite</b> · mientras que <b>whereas</b>"]],
        q: [
          ["match", "Match the connector", [["sin embargo", "however"], ["por lo tanto", "therefore"], ["además", "moreover"], ["de hecho", "in fact"]]],
          ["mc", "Los costes subieron; ___, el beneficio cayó.", ["por lo tanto", "a pesar de", "aunque"], 0, "Cause → consequence: por lo tanto."],
          ["mc", "___ la lluvia, salimos.", ["Aunque", "A pesar de", "Sin embargo"], 1, "a pesar de + noun."],
          ["mc", "Yo prefiero el té, ___ mi hermana prefiere el café.", ["mientras que", "por eso", "es decir"], 0, "Contrast between two people → mientras que."],
          ["build", "However, the market recovered.", "Sin embargo el mercado se recuperó", "pero por recuperaba", "se recuperó = recovered."]
        ] }
    ] },
    { t: "Future, conditional & perfect", d: "Plans, politeness and 'have done'", lessons: [
      { t: "Future & conditional", teach: [
        ["Add to the infinitive", "Future: hablar<b>é</b>, -ás, -á, -emos, -án<br>Conditional: hablar<b>ía</b>, -ías, -ía, -íamos, -ían"],
        ["Irregular stems (both)", "tendr- · saldr- · podr- · pondr- · vendr- · querr- · sabr- · habr- · har- · dir-<br>Probability: <i>¿Dónde estará?</i> = I wonder where he is.<br>Politeness: <i>¿Podría…? Me gustaría…</i>"]],
        q: [
          ["type", "Mañana yo ___ (tener) tiempo.", ["tendré", "tendre"], "Irregular stem tendr- + é."],
          ["mc", "¿Ellos ___ (decir) la verdad?", ["decirán", "dirán", "dicirán"], 1, "decir → dir-."],
          ["mc", "'Serán las diez' means…", ["They will be ten", "It's probably ten o'clock", "It was ten"], 1, "Future of probability."],
          ["mc", "Polite request: ¿___ ayudarme?", ["Puede", "Podría", "Pudo"], 1, "Conditional softens requests."],
          ["build", "I would like a coffee, please.", "Me gustaría un café por favor", "gusto gustaré", "Conditional politeness."]
        ] },
      { t: "Perfect tenses", teach: [
        ["haber + participle", "he, has, ha, hemos, habéis, han + <b>-ado/-ido</b><br>Pluperfect: había, habías… + participle (had done)"],
        ["Irregular participles", "hecho · dicho · escrito · visto · puesto · vuelto · abierto · roto · muerto · resuelto<br>Pronouns go before haber: <i>Lo he hecho.</i>"]],
        q: [
          ["mc", "¿___ (tú) visto la película?", ["Has", "Ha", "Hayas"], 0, "tú → has."],
          ["type", "Nosotros hemos ___ (escribir) el informe.", ["escrito"], "Irregular: escrito."],
          ["mc", "Cuando llegué, el tren ya ___ salido.", ["ha", "había", "habrá"], 1, "Before another past event → pluperfect."],
          ["match", "Participles", [["abrir", "abierto"], ["romper", "roto"], ["decir", "dicho"], ["poner", "puesto"]]],
          ["tf", "'Lo he hecho' means 'I have done it'.", true, "Pronoun before haber."]
        ] }
    ] },
    { t: "Subjunctive I", d: "Wishes, emotions, doubt", lessons: [
      { t: "Forming the subjunctive", teach: [
        ["Opposite vowel", "Take yo present, drop -o, swap vowel:<br>hablar → habl<b>e</b> · comer → com<b>a</b> · tener → teng<b>a</b> · hacer → hag<b>a</b>"],
        ["Irregulars: DISHES", "<b>D</b>ar dé · <b>I</b>r vaya · <b>S</b>er sea · <b>H</b>aber haya · <b>E</b>star esté · <b>S</b>aber sepa"]],
        q: [
          ["mc", "Subjunctive of 'tener' (yo)", ["tena", "tenga", "tiene"], 1, "From tengo → tenga."],
          ["match", "Irregular subjunctives", [["ir", "vaya"], ["ser", "sea"], ["saber", "sepa"], ["dar", "dé"]]],
          ["type", "Subjunctive of 'hacer' (ella)", ["haga"], "From hago → haga."],
          ["mc", "Subjunctive of 'hablar' (nosotros)", ["hablamos", "hablemos", "hablábamos"], 1, "-ar verbs take -e endings."],
          ["tf", "The subjunctive of 'estar' is 'esté'.", true, "One of DISHES."]
        ] },
      { t: "Triggers (WEIRDO)", teach: [
        ["Two subjects + trigger", "<b>W</b>ishes · <b>E</b>motions · <b>I</b>mpersonal · <b>R</b>ecommendations · <b>D</b>oubt/denial · <b>O</b>jalá<br><i>Quiero que <b>vengas</b>.</i> vs <i>Quiero <b>venir</b>.</i> (same subject → infinitive)"],
        ["Belief vs doubt", "<i>Creo que <b>es</b> verdad</i> (indicative)<br><i>No creo que <b>sea</b> verdad</i> (subjunctive)"]],
        q: [
          ["mc", "Quiero que tú ___ conmigo.", ["vienes", "vengas", "venir"], 1, "Wish + different subject → subjunctive."],
          ["mc", "Es importante que ___ a tiempo.", ["llegamos", "lleguemos"], 1, "Impersonal expression → subjunctive."],
          ["mc", "Creo que ___ razón.", ["tienes", "tengas"], 0, "Belief → indicative."],
          ["mc", "No creo que ___ razón.", ["tienes", "tengas"], 1, "Doubt → subjunctive."],
          ["type", "Ojalá ___ (hacer) buen tiempo mañana.", ["haga"], "Ojalá always takes subjunctive."],
          ["build", "I'm glad that you are here.", "Me alegra que estés aquí", "estás eres", "Emotion → subjunctive."]
        ] },
      { t: "Cuando, para que & aunque", teach: [
        ["Future time = subjunctive", "<i>Cuando <b>llegues</b>, llámame.</i> (not yet happened)<br><i>Cuando llego, te llamo.</i> (habit)"],
        ["Always subjunctive", "para que · antes de que · a menos que · sin que<br><b>aunque</b> + subj = even if (hypothetical); + indicative = although (fact)"]],
        q: [
          ["mc", "Cuando ___ a casa, te llamaré.", ["llego", "llegue"], 1, "Future event → subjunctive."],
          ["mc", "Te lo explico para que lo ___.", ["entiendes", "entiendas"], 1, "para que → subjunctive."],
          ["mc", "Antes de que te ___, cierra la puerta.", ["vas", "vayas"], 1, "antes de que → subjunctive."],
          ["tf", "'Aunque llueva, iré' means 'Even if it rains, I'll go'.", true, "aunque + subjunctive = hypothetical."],
          ["type", "Translate (use tú): Call me when you arrive.", ["llámame cuando llegues", "llamame cuando llegues"], "Future 'when' → subjunctive."]
        ] }
    ] },
    { t: "Subjunctive II & 'si' clauses", d: "Hypotheticals like a native", lessons: [
      { t: "Imperfect subjunctive", teach: [
        ["From the ellos preterite", "Drop <b>-ron</b>, add -ra: hablaron → habla<b>ra</b> · tuvieron → tuvie<b>ra</b> · fueron → fue<b>ra</b> · hicieron → hicie<b>ra</b>"],
        ["Sequence of tenses", "Past trigger → imperfect subjunctive:<br><i>Quería que <b>vinieras</b>.</i> <i>Me pidió que lo <b>hiciera</b>.</i>"]],
        q: [
          ["type", "Imperfect subjunctive of 'tener' (yo)", ["tuviera"], "tuvieron → tuviera."],
          ["mc", "Mi jefe quería que yo ___ el informe.", ["termine", "terminara", "terminé"], 1, "Past trigger → imperfect subjunctive."],
          ["mc", "Imperfect subjunctive of 'ir' (ellos)", ["iban", "fueran", "vayan"], 1, "fueron → fueran."],
          ["tf", "'Me pidió que lo hiciera' means 'He asked me to do it'.", true, "pedir que + subjunctive."],
          ["mc", "Imperfect subjunctive of 'decir' (yo)", ["diciera", "dijera", "decía"], 1, "dijeron → dijera."]
        ] },
      { t: "Si clauses", teach: [
        ["Three types", "Real: <i>Si <b>tengo</b> tiempo, <b>iré</b>.</i><br>Hypothetical: <i>Si <b>tuviera</b> dinero, <b>viajaría</b>.</i><br>Past regret: <i>Si <b>hubiera</b> estudiado, <b>habría</b> aprobado.</i>"],
        ["Never present subjunctive after si", "✗ <i>Si tenga</i> · ✓ <i>Si tengo / Si tuviera</i><br><b>como si</b> + imperfect subj: <i>Habla como si fuera el jefe.</i>"]],
        q: [
          ["mc", "Si ___ dinero, compraría una casa.", ["tengo", "tuviera", "tenga"], 1, "Hypothetical → imperfect subjunctive + conditional."],
          ["mc", "Si llueve mañana, ___ en casa.", ["me quedaré", "me quedaría", "me quedara"], 0, "Real possibility → present + future."],
          ["mc", "Si hubiera estudiado, ___.", ["aprobaré", "habría aprobado", "aprobaba"], 1, "Past unreal → conditional perfect."],
          ["tf", "'Si tenga tiempo' is correct Spanish.", false, "Never present subjunctive after si."],
          ["build", "If I were you, I would accept the offer.", "Si fuera tú aceptaría la oferta", "sería sea acepto", "Hypothetical si clause."],
          ["type", "Habla como si ___ (ser) el jefe.", ["fuera", "fuese"], "como si + imperfect subjunctive."]
        ] }
    ] },
    { t: "Advanced phrases & business", d: "Sound fluent at work and with friends", lessons: [
      { t: "Business Spanish", teach: [
        ["Vocabulary", "reunión meeting · plazo deadline · presupuesto budget · beneficio profit · facturación revenue · bolsa stock market · acciones shares · fusión merger · cuota de mercado market share"],
        ["Email phrases", "<i>Le escribo en relación con…</i> I'm writing regarding…<br><i>Quedo a la espera de su respuesta.</i> I look forward to your reply.<br><i>¿Te viene bien el martes?</i> Does Tuesday suit you?"]],
        q: [
          ["match", "Finance vocab", [["plazo", "deadline"], ["presupuesto", "budget"], ["facturación", "revenue"], ["bolsa", "stock market"]]],
          ["mc", "'Quedo a la espera de su respuesta' means…", ["I'm waiting outside", "I look forward to your reply", "I'll answer later"], 1, "Standard formal sign-off."],
          ["mc", "'La fusión' means…", ["the merger", "the fusion cuisine", "the deadline"], 0, "fusión y adquisición = M&A."],
          ["type", "Translate: Does Tuesday suit you? (tú)", ["te viene bien el martes", "¿te viene bien el martes?"], "venir bien = to suit."],
          ["build", "Profits rose ten percent this quarter.", "Los beneficios subieron un diez por ciento este trimestre", "bajaron para", "trimestre = quarter."]
        ] },
      { t: "Idioms", teach: [
        ["Everyday idioms", "estar en las nubes <b>daydreaming</b> · meter la pata <b>put your foot in it</b> · costar un ojo de la cara <b>cost an arm and a leg</b> · ser pan comido <b>a piece of cake</b>"],
        ["More", "tomar el pelo <b>pull someone's leg</b> · echar una mano <b>lend a hand</b> · no tener pelos en la lengua <b>be blunt</b> · dar en el clavo <b>hit the nail on the head</b>"]],
        q: [
          ["match", "Match the idiom", [["meter la pata", "put your foot in it"], ["ser pan comido", "piece of cake"], ["echar una mano", "lend a hand"], ["tomar el pelo", "pull someone's leg"]]],
          ["mc", "'Este coche cuesta un ojo de la cara' means…", ["It costs a fortune", "It's cheap", "It's ugly"], 0, "An arm and a leg."],
          ["mc", "Someone who 'no tiene pelos en la lengua' is…", ["shy", "blunt", "bald"], 1, "Says exactly what they think."],
          ["tf", "'Has dado en el clavo' means 'You got it exactly right'.", true, "Hit the nail on the head."],
          ["mc", "You're not paying attention. Your friend says: 'Estás ___.'", ["en las nubes", "pan comido", "en la pata"], 0, "estar en las nubes = daydreaming."]
        ] },
      { t: "Sound native", teach: [
        ["Fillers & reactions", "o sea <b>I mean</b> · pues <b>well</b> · vale <b>OK</b> · a ver <b>let's see</b> · es que <b>the thing is</b> · menos mal <b>thank goodness</b> · qué va <b>no way</b> · ni idea <b>no clue</b>"],
        ["Power verbs", "<b>acabar de</b> + inf just did · <b>volver a</b> + inf do again · <b>llevar</b> + time + gerund have been doing · <b>soler</b> + inf usually · <b>dejar de</b> + inf stop doing"]],
        q: [
          ["mc", "'Acabo de llegar' means…", ["I'm about to arrive", "I've just arrived", "I finished arriving"], 1, "acabar de = to have just."],
          ["type", "Translate: I've been studying Spanish for two years. (use llevar)", ["llevo dos años estudiando español", "llevo dos años estudiando espanol"], "llevar + time + gerund."],
          ["mc", "'Suelo correr por la mañana' means…", ["I usually run in the morning", "I used to run", "I'm running alone"], 0, "soler = usually."],
          ["match", "Fillers", [["menos mal", "thank goodness"], ["qué va", "no way"], ["ni idea", "no clue"], ["a ver", "let's see"]]],
          ["mc", "'Volví a llamarla' means…", ["I called her back home", "I called her again", "I stopped calling her"], 1, "volver a = again."],
          ["build", "I stopped smoking.", "Dejé de fumar", "volví acabé a", "dejar de = stop doing."]
        ] }
    ] }
  ]
};
