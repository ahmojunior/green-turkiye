import type { GameEvent } from '../types';

export const EVENTS: GameEvent[] = [
  // --- Genel Olaylar ---
  {
    id: 'factory-waste',
    title: { tr: 'Kaçak Atık Dökümü', en: 'Illegal Waste Dumping', de: 'Illegale Müllentsorgung' },
    description: { tr: 'Yerel bir fabrika maliyetleri düşürmek için atıklarını arıtmadan nehre döküyor.', en: 'A local factory is dumping untreated waste into the river to cut costs.', de: 'Eine örtliche Fabrik leitet ungeklärte Abwässer in den Fluss, um Kosten zu sparen.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['water', 'waste'] },
    sources: [
      { label: 'EPA (ABD): ceza, kurala uymamanın kazancını geri almalı', url: 'https://19january2021snapshot.epa.gov/sites/static/files/documents/penasm-civpen-mem.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Fabrikayı Kapat', en: 'Shut Down the Factory', de: 'Fabrik schließen' },
        effects: { budget: -100, happiness: -5, cleanliness: +15 },
        outcome: {
          what: { tr: 'Boru kapandı ve nehir toparlanmaya başladı. Fabrikanın işçileri de işsiz kaldı.', en: 'The pipe was shut and the river began to recover. The factory’s workers also lost their jobs.', de: 'Das Rohr wurde geschlossen, und der Fluss begann sich zu erholen. Die Beschäftigten der Fabrik verloren aber auch ihre Arbeit.' },
          why: { tr: 'Kapatmak kirliliği kaynağında durdurur, en kesin yol budur. Bedelini ise yalnızca patron değil, orada çalışanlar da öder.', en: 'Closing it stops the pollution at its source, and nothing is more certain. But the price is paid by the people who work there, not only by the owner.', de: 'Die Schließung stoppt die Verschmutzung an der Quelle, sicherer geht es nicht. Den Preis zahlen aber auch die Menschen, die dort arbeiten, nicht nur der Besitzer.' }
        }
      },
      {
        text: { tr: 'Ağır Para Cezası Kes', en: 'Impose a Heavy Fine', de: 'Hohe Geldstrafe verhängen' },
        effects: { budget: +50, happiness: 0, cleanliness: +5 },
        outcome: {
          what: { tr: 'Fabrika cezayı ödedi ve atığın bir kısmını arıtmaya başladı. Geceleri yine kaçak boşaltan oldu.', en: 'The factory paid the fine and began treating part of its waste. Some dumping went on at night.', de: 'Die Fabrik zahlte die Strafe und reinigte fortan einen Teil ihres Abwassers. Nachts wurde weiter heimlich eingeleitet.' },
          why: { tr: 'Ceza, arıtmamakla kazanılan paradan küçükse kirletmek kârlı kalır. ABD Çevre Ajansı bu yüzden cezanın en azından bu kazancı geri almasını hedefler.', en: 'If a fine is smaller than the money saved by not treating waste, polluting still pays. That is why the US environment agency aims for penalties that at least take that gain back.', de: 'Ist die Strafe kleiner als das Geld, das man ohne Reinigung spart, lohnt sich Verschmutzung weiterhin. Die US-Umweltbehörde will deshalb mit Strafen mindestens diesen Gewinn abschöpfen.' }
        }
      },
      {
        text: { tr: 'Görmezden Gel (Rüşvet)', en: 'Look the Other Way (Bribe)', de: 'Wegsehen (Bestechung)' },
        bribe: true,
        effects: { budget: +100, happiness: -10, cleanliness: -10 },
        outcome: {
          what: { tr: 'Zarfı aldınız ve fabrika atığını dökmeye devam etti. Nehrin aşağısındakiler suyun renginden anladı.', en: 'You took the envelope and the factory kept dumping. People downstream could tell from the colour of the water.', de: 'Sie nahmen den Umschlag, und die Fabrik leitete weiter ein. Die Menschen flussabwärts merkten es an der Farbe des Wassers.' },
          why: { tr: 'Fabrikanın ödemediği arıtma masrafı yok olmadı. Balıkçıya, çiftçiye ve nehirden su alan şehirlere geçti.', en: 'The treatment cost the factory avoided did not vanish. It passed to the fishers, the farmers and the towns that draw water from the river.', de: 'Die eingesparten Reinigungskosten sind nicht verschwunden. Sie gingen auf Fischer, Bauern und die Städte über, die ihr Wasser aus dem Fluss holen.' }
        }
      }
    ]
  },
  {
    id: 'tourist-season',
    seasons: [0, 1],
    title: { tr: 'Turist Akını', en: 'Tourist Rush', de: 'Touristenansturm' },
    description: { tr: 'Bölgeye turist yağıyor! Ekonomi için harika ama çevre kirliliği artabilir.', en: 'Tourists are pouring into the region! Great for the economy, but pollution may rise.', de: 'Touristen strömen in die Region! Großartig für die Wirtschaft, doch die Umweltverschmutzung könnte zunehmen.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste', 'marine', 'landuse'] },
    sources: [
      { label: 'Scientific Reports: Akdeniz adalarında turizm ve sahil çöpü', url: 'https://www.nature.com/articles/s41598-020-77225-5', status: 'partly-verified' },
      { label: 'WWF: Akdeniz’e giren çöp yazın artıyor', url: 'https://wwf.org.uk/node/38076', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Herkesi Kabul Et', en: 'Welcome Everyone', de: 'Alle willkommen heißen' },
        dirty: false,
        effects: { budget: +80, happiness: +5, cleanliness: -10 },
        outcome: {
          what: { tr: 'Oteller doldu, esnafın yüzü güldü. Çöp kamyonları kalabalığa yetişemedi.', en: 'Hotels filled up and shopkeepers were happy. The rubbish trucks could not keep up with the crowds.', de: 'Die Hotels waren voll, die Händler zufrieden. Die Müllabfuhr kam mit den Menschenmassen nicht mehr mit.' },
          why: { tr: 'Çöp toplama düzeni genelde yerleşik nüfusa göre kurulur, sezonda nüfus katlanır. Akdeniz adalarında yapılan bir çalışmada sahilde çöp birikmesi yoğun sezonda 4,7 kata kadar çıktı.', en: 'Waste collection is usually sized for the people who live there, and in season the population multiplies. In a study of Mediterranean islands, litter built up on beaches up to 4.7 times faster in high season.', de: 'Die Müllabfuhr ist meist auf die Einwohner ausgelegt, in der Saison vervielfacht sich deren Zahl. In einer Studie auf Mittelmeerinseln sammelte sich in der Hochsaison bis zu 4,7-mal so viel Müll am Strand.' }
        }
      },
      {
        text: { tr: 'Eko-Turizm Kotası Koy', en: 'Set an Eco-Tourism Quota', de: 'Ökotourismus-Kontingent einführen' },
        effects: { budget: +20, happiness: 0, cleanliness: +5 },
        outcome: {
          what: { tr: 'Daha az ziyaretçi geldi. Sahiller ve yollar temiz kaldı, bazı işletmeler kazancının azaldığını söyledi.', en: 'Fewer visitors came. Beaches and roads stayed clean, and some businesses said they earned less.', de: 'Es kamen weniger Besucher. Strände und Straßen blieben sauber, manche Betriebe verdienten nach eigenen Angaben weniger.' },
          why: { tr: 'Kota, bir yerin kaldırabileceği yükü aşmamak içindir. Turist zaten temiz sahile gelir; onu kirletmek, gelecek yılın gelirini harcamaktır.', en: 'A quota keeps a place within the load it can carry. Tourists come for the clean beach, so spoiling it spends next year’s income.', de: 'Eine Quote hält einen Ort innerhalb der Last, die er tragen kann. Touristen kommen wegen des sauberen Strandes; ihn zu verschmutzen heißt, die Einnahmen des nächsten Jahres auszugeben.' }
        }
      }
    ]
  },
  {
    id: 'forest-fire-risk',
    seasons: [1],
    title: { tr: 'Orman Yangını Riski', en: 'Forest Fire Risk', de: 'Waldbrandgefahr' },
    description: { tr: 'Sıcak hava dalgası orman yangını riskini artırıyor.', en: 'A heatwave is increasing the risk of forest fires.', de: 'Eine Hitzewelle erhöht die Gefahr von Waldbränden.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['hazard', 'air'] },
    sources: [
      { label: 'UNEP: orman yangınları artıyor, hükümetler hazır değil (2022)', url: 'https://www.unep.org/news-and-stories/press-release/number-wildfires-rise-50-cent-2100-and-governments-are-not-prepared', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Gözetleme Kuleleri Kur', en: 'Build Watchtowers', de: 'Wachtürme errichten' },
        effects: { budget: -60, happiness: +5, cleanliness: +5 },
        outcome: {
          what: { tr: 'Kuleden görülen iki duman, büyümeden söndürüldü.', en: 'Two plumes of smoke were spotted from the towers and put out before they grew.', de: 'Zwei Rauchsäulen wurden von den Türmen aus entdeckt und gelöscht, bevor sie sich ausbreiteten.' },
          why: { tr: 'Yangın ilk dakikalarda küçüktür, geç kalınırsa ekiplerin gücünü aşar. BM Çevre Programı’na göre dünyada yangın parasının yarısından fazlası söndürmeye, yüzde birinden azı planlama ve önlemeye gidiyor.', en: 'A fire is small in its first minutes; leave it and it outgrows the crews. According to the UN Environment Programme, more than half of wildfire money goes to fighting fires and less than one percent to planning and prevention.', de: 'In den ersten Minuten ist ein Feuer klein, später überfordert es die Einsatzkräfte. Laut UN-Umweltprogramm fließt mehr als die Hälfte der Mittel ins Löschen und weniger als ein Prozent in Planung und Vorsorge.' }
        }
      },
      {
        text: { tr: 'Bütçe Ayırma', en: 'Don’t Allocate Budget', de: 'Kein Budget bereitstellen' },
        effects: { budget: 0, happiness: -5, cleanliness: -10 },
        outcome: {
          what: { tr: 'Para kasada kaldı. Yangın geç fark edildi ve bir yamaç kül oldu.', en: 'The money stayed in the treasury. A fire was noticed late and a hillside burned to ash.', de: 'Das Geld blieb in der Kasse. Ein Feuer wurde spät bemerkt, und ein Hang verbrannte.' },
          why: { tr: 'Önlem almamak bedava görünür, çünkü faturası yangından sonra gelir: söndürme, yanan evler, duman ve ağaçsız yamaçta kayan toprak.', en: 'Skipping prevention looks free because the bill comes after the fire: firefighting, burned homes, smoke, and soil sliding off a slope with no trees.', de: 'Keine Vorsorge wirkt kostenlos, weil die Rechnung erst nach dem Feuer kommt: Löscharbeiten, verbrannte Häuser, Rauch und Erde, die vom kahlen Hang rutscht.' }
        }
      }
    ]
  },
  {
    id: 'plastic-ban',
    title: { tr: 'Plastik Poşet Tartışması', en: 'The Plastic Bag Debate', de: 'Streit um die Plastiktüte' },
    description: { tr: "Marketler ücretsiz poşet dağıtmaya devam etmek istiyor. Türkiye 1 Ocak 2019'da poşeti ücretli yaptı (25 kuruş) ve Bakanlık ilk yıllarda kullanımın yaklaşık %75 azaldığını açıkladı.", en: 'Supermarkets want to keep handing out free bags. Turkey introduced a charge of 25 kuruş per bag on 1 January 2019, and the ministry reported use falling by roughly 75% in the first years.', de: 'Supermärkte wollen weiter kostenlose Tüten ausgeben. Die Türkei führte am 1. Januar 2019 ein Entgelt von 25 Kuruş ein; das Ministerium meldete in den ersten Jahren rund 75% weniger Verbrauch.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste'], mechanisms: ['price-signal'] },
    sources: [
      { label: 'CNN Türk: ücretli poşet uygulaması ve kullanımdaki düşüş', url: 'https://www.cnnturk.com/ekonomi/turkiye/market-posetinin-incelikleri-kullanimi-hizla-azaliyor-ama-suistimallere-dikkat-991386', status: 'partly-verified' },
      { label: 'Diken: poşet kullanımı yüzde 75 düştü (Bakanlık verisi)', url: 'https://www.diken.com.tr/?p=1010769', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Tam Yasak Uygula', en: 'Enforce a Full Ban', de: 'Vollständiges Verbot durchsetzen' },
        effects: { budget: -40, happiness: -10, cleanliness: +25 },
        outcome: {
          what: { tr: 'Poşet raftan kalktı; bez çanta satışı arttı, denetim maliyeti ve esnaf tepkisi de arttı.', en: 'Bags disappeared from the counter: cloth bag sales rose, and so did enforcement costs and shopkeeper anger.', de: 'Die Tüte verschwand: Stoffbeutel verkauften sich besser, Kontrollkosten und Ärger im Handel stiegen ebenso.' },
          why: { tr: 'Yasak en hızlı düşüşü verir ama en çok direnci ve denetim yükünü de getirir; kayıt dışı dağıtım bu yüzden sık görülür.', en: 'A ban delivers the fastest drop but also the most resistance and the heaviest enforcement load, which is why informal hand-outs are common.', de: 'Ein Verbot wirkt am schnellsten, erzeugt aber den meisten Widerstand und Kontrollaufwand; informelle Ausgabe ist deshalb häufig.' }
        }
      },
      {
        text: { tr: 'Ücretlendir ve Denetle', en: 'Charge a Fee and Regulate', de: 'Entgelt erheben und kontrollieren' },
        effects: { budget: +30, happiness: -5, cleanliness: +15 },
        outcome: {
          what: { tr: 'Poşet 25 kuruş oldu; kullanım hızla düştü ve ücretin bir kısmı geri dönüşüm payı olarak bütçeye geldi.', en: 'Bags went to 25 kuruş: use fell quickly and part of the fee came into the budget as a recycling contribution.', de: 'Die Tüte kostete 25 Kuruş: Der Verbrauch sank rasch, ein Teil des Entgelts floss als Recyclingbeitrag in den Haushalt.' },
          why: { tr: 'Küçük ama görünür bir fiyat, kararı tam alışveriş anına taşır. Türkiye\'de gerçek uygulama da budur ve ilk yıllarda kullanımın yaklaşık %75 azaldığı bildirildi: davranış değişimi için yasak şart değil.', en: 'A small but visible price moves the decision to the moment of shopping. This is what Turkey actually did, and use reportedly fell by about 75% in the first years: changing behaviour did not require a ban.', de: 'Ein kleiner, sichtbarer Preis verlegt die Entscheidung in den Einkaufsmoment. Genau das tat die Türkei, der Verbrauch sank in den ersten Jahren um etwa 75%: Verhaltensänderung braucht kein Verbot.' }
        }
      },
      {
        text: { tr: 'Sektörü Serbest Bırak', en: 'Leave the Industry Unregulated', de: 'Branche unreguliert lassen' },
        effects: { budget: +10, happiness: +5, cleanliness: -15 },
        outcome: {
          what: { tr: 'Poşet ücretsiz kaldı, kimse şikayet etmedi ve dere ağızlarında biriken plastik arttı.', en: 'Bags stayed free, nobody complained, and the plastic piling up at stream mouths grew.', de: 'Die Tüten blieben gratis, niemand beschwerte sich, und der Plastikmüll an den Bachmündungen nahm zu.' },
          why: { tr: 'Ücretsiz poşetin maliyeti kaybolmaz, yalnızca görünmez olur: toplama, temizlik ve kıyıda kalan plastik olarak topluma geri döner.', en: 'The cost of a free bag does not disappear, it only becomes invisible: it returns as collection, clean-up and plastic left on the shore.', de: 'Die Kosten der Gratistüte verschwinden nicht, sie werden unsichtbar: Sie kehren als Sammlung, Reinigung und Strandplastik zurück.' }
        }
      }
    ]
  },
  {
    id: 'solar-incentive',
    title: { tr: 'Güneş Enerjisi Teşviki', en: 'Solar Energy Incentive', de: 'Förderung für Solarenergie' },
    description: { tr: 'Uluslararası bir fon güneş tarlası için hibe veriyor ama arazi istiyor. Panel elektrik üretir; aynı dönümde o yıl yiyecek üretilmez. Bu bir kirlilik sorunu değil, arazi kullanımı tercihidir.', en: 'An international fund is offering a grant for a solar farm, but it wants land. Panels make electricity; the same field grows no food that year. This is a land-use choice rather than a pollution problem.', de: 'Ein internationaler Fonds bietet Zuschüsse für einen Solarpark, verlangt aber Fläche. Module erzeugen Strom; dasselbe Feld liefert in dem Jahr keine Nahrung. Das ist eine Flächennutzungsfrage, kein Verschmutzungsproblem.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['energy', 'landuse'] },
    sources: [
      { label: 'AB Ortak Araştırma Merkezi: çatılardaki güneş potansiyeli', url: 'https://joint-research-centre.ec.europa.eu/jrc-news-and-updates/pv-rooftops-and-beyond-can-surpass-targets-while-preserving-environment-2024-02-14_en', status: 'partly-verified' },
      { label: 'AB Ortak Araştırma Merkezi: tarım ve paneli aynı arazide birleştirmek', url: 'https://joint-research-centre.ec.europa.eu/jrc-news-and-updates/agrivoltaics-alone-could-surpass-eu-photovoltaic-2030-goals-2023-10-12_en', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Tarım Arazisine Kur', en: 'Build on Farmland', de: 'Auf Ackerland bauen' },
        effects: { budget: +100, happiness: -10, cleanliness: +10 },
        outcome: {
          what: { tr: 'Hibe geldi, paneller hızla kuruldu. Çiftçiler ekecek tarla kalmadığını söyledi.', en: 'The grant arrived and the panels went up fast. Farmers said there was no field left to sow.', de: 'Der Zuschuss kam, die Module standen schnell. Die Bauern sagten, ihnen bleibe kein Feld zum Säen.' },
          why: { tr: 'Düz ve yola yakın tarla, panel için de en ucuz yerdir; bu yüzden ikisi aynı toprağa talip olur. Panelleri yükseltip altında ekim yapmak ise ikisini birleştirebilir.', en: 'Flat land near a road is the cheapest place for panels too, so both want the same soil. Raising the panels and farming underneath can combine the two.', de: 'Ebenes Land an der Straße ist auch für Module der billigste Platz, deshalb wollen beide denselben Boden. Höher gestellte Module mit Anbau darunter können beides verbinden.' }
        }
      },
      {
        text: { tr: 'Çorak Araziye ve Çatılara Kur', en: 'Build on Barren Land and Rooftops', de: 'Auf Ödland und Dächern bauen' },
        effects: { budget: -20, happiness: -5, cleanliness: +15 },
        outcome: {
          what: { tr: 'Kurulum yavaş ve pahalı oldu. Elektrik üretimi başladı, hiçbir tarla kaybedilmedi.', en: 'Installation was slow and costly. Power started to flow and not one field was lost.', de: 'Der Aufbau war langsam und teuer. Der Strom floss, und kein einziges Feld ging verloren.' },
          why: { tr: 'Çatı zaten kullanılan bir yerdir, yeni arazi istemez. Avrupa Komisyonu’nun araştırma merkezi, çatıların tek başına çok büyük bir güneş potansiyeli olduğunu hesaplıyor.', en: 'A roof is space already in use, so it needs no new land. The European Commission’s research centre estimates that rooftops alone hold a very large solar potential.', de: 'Ein Dach ist bereits genutzte Fläche und braucht kein neues Land. Die Forschungsstelle der EU-Kommission sieht allein auf Dächern ein sehr großes Solarpotenzial.' }
        }
      },
      {
        text: { tr: 'Teklifi Reddet', en: 'Turn the Offer Down', de: 'Angebot ablehnen' },
        effects: { budget: 0, happiness: 0, cleanliness: -5 },
        outcome: {
          what: { tr: 'Arazi olduğu gibi kaldı. Elektrik eski, yakıt yakan santrallerden gelmeye devam etti.', en: 'The land stayed as it was. Electricity kept coming from the old fuel-burning plants.', de: 'Das Land blieb, wie es war. Der Strom kam weiter aus den alten Kraftwerken, die Brennstoff verbrennen.' },
          why: { tr: 'Hiçbir şey yapmamak da bir seçimdir: bugünkü santraller çalıştıkça havayı kirletmeyi sürdürür.', en: 'Doing nothing is a choice too: as long as today’s plants run, they keep polluting the air.', de: 'Auch Nichtstun ist eine Entscheidung: Solange die heutigen Kraftwerke laufen, verschmutzen sie weiter die Luft.' }
        }
      }
    ]
  },
  {
    id: 'ewaste-dump',
    title: { tr: 'Elektronik Atık Krizi', en: 'E-Waste Crisis', de: 'Elektroschrott-Krise' },
    description: { tr: 'Çöp sahasına giden elektronik atıktaki kurşun ve ağır metaller toprağa ve suya sızıyor. Metal ayırmak için açıkta yakma yöntemi ise aynı metalleri doğrudan havaya veriyor.', en: 'Lead and heavy metals in the e-waste going to landfill are leaching into soil and water, while open burning to recover metals puts those same metals straight into the air.', de: 'Blei und Schwermetalle aus dem Elektroschrott auf der Deponie sickern in Boden und Wasser; offenes Verbrennen zur Metallgewinnung bringt dieselben Metalle direkt in die Luft.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste', 'soil', 'air'], mechanisms: ['pollution-displacement'] },
    sources: [
      { label: 'Basel Sözleşmesi sekretaryası: elektronik atığın gizli maliyeti', url: 'https://www.brsmeas.org/?tabid=7717', status: 'verified' },
      { label: 'PRB: e-atığın insan ve çevre üzerindeki etkileri', url: 'https://www.prb.org/resources/the-human-and-environmental-effects-of-e-waste/', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Toplama ve Geri Dönüşüm Tesisi Kur', en: 'Build Collection and Recycling', de: 'Sammlung und Recycling aufbauen' },
        effects: { budget: -80, happiness: +10, cleanliness: +15 },
        outcome: {
          what: { tr: 'Cihazlar kayıtlı tesiste sökülmeye başladı; metaller geri kazanıldı, çöp sahasına giden yük azaldı.', en: 'Devices began to be dismantled at a licensed facility: metals were recovered and less waste reached the landfill.', de: 'Geräte wurden in einer zugelassenen Anlage zerlegt: Metalle zurückgewonnen, weniger Last auf der Deponie.' },
          why: { tr: 'Elektronik atık aslında yoğun bir metal kaynağıdır. Kontrollü sökümde aynı metaller gelir getirir; kontrolsüz yakmada ise solunan havaya karışır.', en: 'E-waste is in fact a dense source of metals. Dismantled under control, those metals earn money; burned without control, they end up in the air people breathe.', de: 'Elektroschrott ist tatsächlich eine dichte Metallquelle. Kontrolliert zerlegt bringen die Metalle Erlöse; unkontrolliert verbrannt landen sie in der Atemluft.' }
        }
      },
      {
        text: { tr: 'Yurt Dışına İhraç Et', en: 'Export It Abroad', de: 'Ins Ausland exportieren' },
        effects: { budget: +40, happiness: -5, cleanliness: 0 },
        delayed: [
          {
            inDays: 15,
            effects: { budget: -30, happiness: -8 },
            message: { tr: 'İhraç edilen atık sınırda durduruldu: iade ve ceza masrafı çıktı.', en: 'The exported waste was stopped at the border: it came back, with a fine attached.', de: 'Der exportierte Abfall wurde an der Grenze gestoppt: Rückführung samt Strafe.' }
          }
        ],
        outcome: {
          what: { tr: 'Atık gemiye yüklendi ve kasaya para girdi; yerel çöp sahası olduğu gibi kaldı.', en: 'The waste was loaded onto a ship and money came in; the local landfill stayed exactly as it was.', de: 'Der Abfall ging aufs Schiff und Geld kam herein; die lokale Deponie blieb unverändert.' },
          why: { tr: 'İhracat kirliliği yok etmez, taşır. Tehlikeli atığın sınır ötesi hareketi Basel Sözleşmesi\'ne göre alıcı ülkenin önceden bilgilendirilmiş onayını gerektirir ve sevkiyatlar sıkça "ikinci el" diye beyan edilir; varış yerindeki enformel geri kazanımda işçiler kurşuna ve yanma dumanına maruz kalır.', en: 'Export moves pollution rather than removing it. Transboundary movement of hazardous waste requires the receiving country\'s prior informed consent under the Basel Convention, and shipments are often declared as second-hand goods; at the destination, informal recovery exposes workers to lead and burning fumes.', de: 'Export beseitigt die Verschmutzung nicht, er verlagert sie. Grenzüberschreitende Verbringung gefährlicher Abfälle verlangt nach der Basler Konvention die vorherige Zustimmung des Empfängerlandes; Sendungen werden oft als Gebrauchtware deklariert, und am Ziel setzt informelle Verwertung Arbeiter Blei und Brandrauch aus.' }
        }
      },
      {
        text: { tr: 'Üreticiye Geri Alma Yükümlülüğü Getir', en: 'Make Producers Take Devices Back', de: 'Rücknahmepflicht für Hersteller' },
        effects: { budget: -20, happiness: -5, cleanliness: +18 },
        outcome: {
          what: { tr: 'Satış noktaları eski cihazı geri almaya başladı; maliyet ürün fiyatına yansıdı, toplama oranı yükseldi.', en: 'Shops started taking old devices back: the cost showed up in prices and collection rates rose.', de: 'Händler nahmen Altgeräte zurück: Die Kosten landeten im Preis, die Sammelquote stieg.' },
          why: { tr: 'Toplamanın maliyeti bir yerde duruyor. Üreticiye verildiğinde, cihazı sökülebilir ve geri kazanılabilir tasarlamak şirketin kendi çıkarına dönüşür.', en: 'The cost of collection always sits somewhere. Put on the producer, designing devices to be taken apart and recovered becomes the company\'s own interest.', de: 'Die Sammelkosten liegen immer irgendwo. Beim Hersteller wird es zu dessen eigenem Interesse, Geräte zerlegbar und verwertbar zu konstruieren.' }
        }
      }
    ]
  },

  // --- MARMARA BÖLGESİ EKLEMELERİ ---
  {
    id: 'marmara-urban-renewal',
    regionId: 'marmara',
    title: { tr: 'Yıkımda Asbest Riski', en: 'Asbestos in the Demolition', de: 'Asbest beim Abriss' },
    description: { tr: "İstanbul'da riskli binaların yıkımı hızlanıyor. Eski yapı stokunda çatı levhası, boru ve yalıtımda asbest bulunabiliyor; kuru yıkım lifleri doğrudan havaya veriyor.", en: 'Demolition of at-risk buildings in Istanbul is speeding up. Older building stock can contain asbestos in roof sheets, pipes and insulation, and dry demolition puts the fibres straight into the air.', de: 'Der Abriss einsturzgefährdeter Gebäude in Istanbul beschleunigt sich. Alte Bausubstanz kann Asbest in Dachplatten, Rohren und Dämmung enthalten; trockener Abriss setzt die Fasern direkt frei.' },
    location: { provinces: ['İstanbul'] },
    tags: { pollution: ['air', 'waste', 'hazard'], mechanisms: ['asbestos-fibre-release'] },
    sources: [
      { label: 'Dünya: enkaz ve yıkımlarda asbest uyarısı, söküm uzmanları', url: 'https://www.dunya.com/gundem/enkaz-bolgesi-tehlike-saciyor-yikimlar-izlenmemeli-haberi-686563', status: 'partly-verified' },
      { label: 'BirGün: TMMOB ve tabip odalarından asbest uyarısı', url: 'https://www.birgun.net/haber/tmmob-den-deprem-bolgesi-icin-asbest-uyarisi-421911', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Yıkımları Hızlandır', en: 'Speed Up the Demolitions', de: 'Abrisse beschleunigen' },
        effects: { budget: -50, happiness: -15, cleanliness: -15 },
        delayed: [
          {
            inDays: 22,
            effects: { happiness: -10 },
            message: { tr: 'Yıkım yapılan mahallede solunum yolu şikayetleri arttı.', en: 'Respiratory complaints have risen in the demolition neighbourhood.', de: 'Im Abrissviertel häufen sich Atemwegsbeschwerden.' }
          }
        ],
        outcome: {
          what: { tr: 'Binalar hızla indi; çevredeki sokaklarda toz şikayetleri ve lif maruziyeti arttı.', en: 'The buildings came down fast, and dust complaints and fibre exposure rose in the surrounding streets.', de: 'Die Gebäude fielen schnell, Staubbeschwerden und Faserbelastung in den Straßen nahmen zu.' },
          why: { tr: 'Asbest ancak havalanınca tehlikelidir. Kuru yıkım molozdaki lifi solunabilir hale getirir ve etkisi yıllar sonra akciğer hastalığı olarak ortaya çıkar.', en: 'Asbestos is dangerous once it becomes airborne. Dry demolition makes the fibres in the rubble breathable, and the effect shows up years later as lung disease.', de: 'Asbest ist gefährlich, sobald er in die Luft gelangt. Trockener Abriss macht die Fasern einatembar; die Folgen zeigen sich Jahre später als Lungenerkrankung.' }
        }
      },
      {
        text: { tr: 'Önce Asbest Tespiti, Sonra Islak Söküm', en: 'Survey for Asbestos First, Then Wet Removal', de: 'Erst Asbesterkundung, dann Nassentfernung' },
        effects: { budget: -120, happiness: +5, cleanliness: +10 },
        outcome: {
          what: { tr: 'Yıkım ruhsatından önce tespit raporu ve lisanslı söküm zorunlu oldu; program yavaşladı, maliyet arttı, lif ölçümleri düşük kaldı.', en: 'A survey report and licensed removal became mandatory before any demolition permit: the programme slowed, costs rose, and fibre readings stayed low.', de: 'Vor jeder Abrissgenehmigung wurden Gutachten und lizenzierter Rückbau Pflicht: langsamer, teurer, aber die Fasermesswerte blieben niedrig.' },
          why: { tr: 'Meslek odalarının önerdiği sıra budur: önce asbest envanteri, sonra lisanslı söküm, yıkım sırasında sulama ve FFP3 maske. Lif havaya karışmadan alınırsa risk kaynağında biter.', en: 'This is the order the professional chambers call for: inventory first, then licensed removal, with wetting and FFP3 masks during demolition. Capture the fibre before it flies and the risk ends at source.', de: 'Genau diese Reihenfolge fordern die Kammern: erst Inventar, dann lizenzierter Rückbau, beim Abriss Benetzung und FFP3-Masken. Wird die Faser vorher gebunden, endet das Risiko an der Quelle.' }
        }
      },
      {
        text: { tr: 'Sadece Toz Bariyeri Kur', en: 'Just Put Up Dust Barriers', de: 'Nur Staubschutzwände aufstellen' },
        effects: { budget: -70, happiness: +5, cleanliness: -5 },
        outcome: {
          what: { tr: 'Branda ve su perdesi görünür tozu azalttı, şikayetler düştü; asbest sorunu olduğu yerde kaldı.', en: 'Sheeting and water curtains cut the visible dust and the complaints, while the asbestos problem stayed exactly where it was.', de: 'Planen und Wasserschleier verringerten sichtbaren Staub und Beschwerden; das Asbestproblem blieb unverändert.' },
          why: { tr: 'Bariyer iri tozu tutar, asbest lifini değil. Görünür kirlilik ile sağlık riski aynı şey değildir.', en: 'A barrier holds back coarse dust, not asbestos fibres. Visible pollution and health risk are not the same thing.', de: 'Eine Barriere hält groben Staub zurück, keine Asbestfasern. Sichtbare Verschmutzung und Gesundheitsrisiko sind nicht dasselbe.' }
        }
      }
    ]
  },
  {
    id: 'thrace-sunflower',
    regionId: 'marmara',
    title: { tr: 'Ayçiçeği Tarlalarında Sanayi', en: 'Industry in Sunflower Fields', de: 'Industrie in den Sonnenblumenfeldern' },
    description: { tr: 'Trakya\'daki verimli ayçiçeği tarlalarına yeni bir organize sanayi bölgesi kurulmak isteniyor.', en: 'A new organized industrial zone is planned on Thrace’s fertile sunflower fields.', de: 'Auf den fruchtbaren Sonnenblumenfeldern Thrakiens soll ein neues Industriegebiet entstehen.' },
    location: { provinces: ['Tekirdağ', 'Edirne', 'Kırklareli'] },
    tags: { pollution: ['landuse', 'air'] },
    choices: [
      {
        text: { tr: 'Sanayiye İzin Ver', en: 'Allow the Industry', de: 'Industrie genehmigen' },
        effects: { budget: +130, happiness: -20, cleanliness: -15 }
      },
      {
        text: { tr: 'Tarımsal Sit Alanı İlan Et', en: 'Declare an Agricultural Conservation Area', de: 'Landwirtschaftliches Schutzgebiet ausweisen' },
        effects: { budget: -30, happiness: +15, cleanliness: +10 }
      }
    ]
  },

  // --- EGE BÖLGESİ EKLEMELERİ ---
  {
    id: 'aegean-wind-siting',
    regionId: 'aegean',
    title: { tr: 'Rüzgar Santrali Nereye Kurulsun?', en: 'Where Should the Wind Farm Go?', de: 'Wohin mit dem Windpark?' },
    description: { tr: "Ege'de yeni bir rüzgar santralinin yeri tartışılıyor. Rüzgar düşük karbonludur; etkisi büyük ölçüde nereye kurulduğuna bağlıdır. Türkiye'nin belgelenmiş süzülen kuş göç boğazları Boğaziçi, Borçka ve Hatay-Belen'dir.", en: 'The site for a new Aegean wind farm is under debate. Wind power is low-carbon; its impact depends mostly on where it is built. Turkey\'s documented soaring-bird bottlenecks are the Bosphorus, Borçka and Belen in Hatay.', de: 'Der Standort eines neuen Windparks in der Ägäis wird diskutiert. Windkraft ist kohlenstoffarm; ihre Wirkung hängt vor allem vom Standort ab. Die belegten Zugengpässe der Segelvögel sind Bosporus, Borçka und Belen in Hatay.' },
    location: { provinces: ['İzmir', 'Manisa'] },
    tags: { pollution: ['energy', 'biodiversity', 'landuse'], mechanisms: ['siting'] },
    sources: [
      { label: 'Belen Geçidi süzülen kuş göçü sayımı, ilkbahar 2015 (Niğde ÖHÜ arşivi)', url: 'https://acikerisim.ohu.edu.tr/items/5f224e34-2217-4813-b497-6aedd243adb6', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Planlandığı Gibi Onayla', en: 'Approve It as Planned', de: 'Wie geplant genehmigen' },
        // Energy gain and habitat loss cancel on the one bar we have: the cost of
        // skipping the survey is real but unmeasured, which is the point.
        effects: { budget: +60, happiness: +5, cleanliness: 0 },
        delayed: [
          {
            inDays: 14,
            effects: { cleanliness: -8 },
            message: { tr: 'Göç mevsiminde türbinlerin altında kuş kayıpları bildirildi.', en: 'Bird losses have been reported under the turbines during the migration season.', de: 'In der Zugzeit wurden Vogelverluste unter den Turbinen gemeldet.' }
          }
        ],
        outcome: {
          what: { tr: 'Türbinler kuruldu ve bölgeye düşük karbonlu elektrik geldi; kuş ve habitat etkisi hiç ölçülmedi.', en: 'The turbines went up and the region gained low-carbon electricity, with the effect on birds and habitat never measured.', de: 'Die Turbinen entstanden und die Region bekam kohlenstoffarmen Strom; die Wirkung auf Vögel und Lebensraum wurde nie gemessen.' },
          why: { tr: 'Ölçülmeyen etki yok sayılmış olmaz. Saha öncesi göç ve habitat etüdü yapılmadığında risk ortadan kalkmaz, yalnızca görünmez olur.', en: 'An impact you do not measure has not been avoided. Without a pre-construction migration and habitat survey the risk is not removed, only made invisible.', de: 'Eine nicht gemessene Wirkung ist keine vermiedene Wirkung. Ohne vorherige Zug- und Habitatstudie verschwindet das Risiko nicht, es wird nur unsichtbar.' }
        }
      },
      {
        text: { tr: 'Önce Bir Yıllık Kuş ve Habitat Etüdü', en: 'Run a Year of Bird and Habitat Surveys First', de: 'Zuerst ein Jahr Vogel- und Habitatstudie' },
        effects: { budget: -50, happiness: +5, cleanliness: +15 },
        outcome: {
          what: { tr: 'Proje bir yıl gecikti; etüt sonucuna göre birkaç türbinin yeri değişti ve santral kuruldu.', en: 'The project slipped by a year; the survey moved a handful of turbines and the farm was built.', de: 'Das Projekt verzögerte sich um ein Jahr; die Studie verschob einige Turbinen, der Park wurde gebaut.' },
          why: { tr: 'Göç birkaç hafta içinde yoğunlaşır ve belirli hatlarda akar. Bu hatlar bilinirse etkinin büyük kısmı birkaç türbinin yerini değiştirerek önlenebilir; bilinmezse önlenemez.', en: 'Migration concentrates into a few weeks and follows specific lines. Once you know those lines, most of the impact can be avoided by moving a few turbines; without them, it cannot.', de: 'Der Zug bündelt sich auf wenige Wochen und feste Linien. Kennt man sie, lässt sich der Großteil der Wirkung durch das Versetzen weniger Turbinen vermeiden, sonst nicht.' }
        }
      },
      {
        text: { tr: 'Projeyi İptal Et', en: 'Cancel the Project', de: 'Projekt absagen' },
        effects: { budget: -20, happiness: -10, cleanliness: -5 },
        outcome: {
          what: { tr: 'Proje rafa kalktı; bölgenin elektriği mevcut santrallerden gelmeye devam etti.', en: 'The project was shelved and the region kept drawing its power from the existing plants.', de: 'Das Projekt wurde gestoppt; die Region bezog ihren Strom weiter aus den bestehenden Kraftwerken.' },
          why: { tr: 'İptal, elektrik ihtiyacını ortadan kaldırmaz. Açık çoğunlukla mevcut üretimle, yani ağırlıklı fosil kaynakla kapanır: karşılaştırma "santral mi, hiçbir şey mi" değil, "hangi santral" sorusudur.', en: 'Cancelling does not remove the demand. The gap is usually filled by existing, mostly fossil generation: the comparison is never plant versus nothing, it is which plant.', de: 'Eine Absage beseitigt den Bedarf nicht. Die Lücke füllt meist der bestehende, überwiegend fossile Kraftwerkspark: Die Frage lautet nie Kraftwerk oder nichts, sondern welches Kraftwerk.' }
        }
      }
    ]
  },

  // --- AKDENİZ BÖLGESİ EKLEMELERİ ---
  {
    id: 'med-invasive-fish',
    regionId: 'mediterranean',
    title: { tr: 'İstilacı Türler', en: 'Invasive Species', de: 'Invasive Arten' },
    description: { tr: "Süveyş üzerinden gelen balon balığı ve aslan balığı Akdeniz kıyılarında yayılıyor. Balon balığı ağlara zarar veriyor ve tüketildiğinde zehirlenmeye yol açabiliyor; 2020 sonunda bir tebliğle kuyruk başına 5 TL destek ödemesi başlatıldı.", en: 'Pufferfish and lionfish arriving through Suez are spreading along the Mediterranean coast. Pufferfish damage nets and can poison anyone who eats them; a government notice in late 2020 introduced a 5 TL payment per tail.', de: 'Über Suez eingewanderte Kugelfische und Rotfeuerfische breiten sich an der Mittelmeerküste aus. Kugelfische beschädigen Netze und können beim Verzehr vergiften; Ende 2020 führte ein Erlass 5 TL je Schwanz ein.' },
    location: { provinces: ['Hatay', 'Mersin', 'Antalya', 'Muğla'], basin: 'Akdeniz' },
    tags: { pollution: ['biodiversity', 'marine'], mechanisms: ['lessepsian-migration'] },
    sources: [
      { label: 'Hürriyet: balon balığı avlayana kuyruk başına 5 TL destek', url: 'https://www.hurriyet.com.tr/ekonomi/balon-baligi-avlayana-5-tl-destek-41678300', status: 'partly-verified' },
      { label: 'Diken: destek ödemesi sona erdi, 24 günde 36 bin balık', url: 'https://www.diken.com.tr/?p=900647', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Kuyruk Başına Destek Ödemesi Yap', en: 'Pay a Bounty Per Tail', de: 'Prämie je Schwanz zahlen' },
        effects: { budget: -40, happiness: +10, cleanliness: +3 },
        outcome: {
          what: { tr: 'Balıkçılar kısa sürede on binlerce balon balığı getirdi; destek bütçesi dolunca program durdu.', en: 'Fishers landed tens of thousands of pufferfish within weeks, and the programme stopped once its budget was used up.', de: 'Fischer brachten binnen Wochen Zehntausende Kugelfische; als das Budget erschöpft war, endete das Programm.' },
          why: { tr: 'Ödül avı artırır ve yayılmayı yavaşlatır, ama türü yok etmez: tebliğ 1 milyon kuyrukla sınırlıydı ve Antalya\'da 24 günde 36 bin balık getirildi. Yerleşmiş bir istilacıyı geri almak, yayılmasını yavaşlatmaktan çok daha zordur.', en: 'A bounty raises the catch and slows the spread without eradicating the species: the notice was capped at one million tails, and 36,000 fish came in within 24 days in Antalya. Rolling back an established invader is far harder than slowing it.', de: 'Eine Prämie erhöht den Fang und bremst die Ausbreitung, rottet die Art aber nicht aus: Der Erlass war auf eine Million Schwänze begrenzt, in Antalya kamen in 24 Tagen 36.000 Fische zusammen. Einen etablierten Einwanderer zurückzudrängen ist weit schwerer, als ihn zu bremsen.' }
        }
      },
      {
        text: { tr: 'Doğal Dengeye Bırak', en: 'Let Nature Find Its Balance', de: 'Der Natur ihren Lauf lassen' },
        effects: { budget: 0, happiness: -10, cleanliness: -10 },
        outcome: {
          what: { tr: 'İstilacı türlerin payı artmaya devam etti, yerli stoklar ve balıkçının geliri düştü.', en: 'The invaders kept gaining ground while native stocks and fishing income fell.', de: 'Die invasiven Arten breiteten sich weiter aus, heimische Bestände und Fischereieinkommen sanken.' },
          why: { tr: '"Denge" kendiliğinden kurulmaz: bu türlerin yeni bölgede doğal avcısı yoktur, bu yüzden rekabet tek yönlü işler.', en: 'Balance does not restore itself: these species have no natural predator in the new range, so the competition runs one way.', de: 'Ein Gleichgewicht stellt sich nicht von selbst ein: Diese Arten haben im neuen Gebiet keine natürlichen Feinde, die Konkurrenz läuft einseitig.' }
        }
      },
      {
        text: { tr: 'İzleme Ağı ve Halk Sağlığı Uyarısı Kur', en: 'Set Up Monitoring and a Public Health Warning', de: 'Monitoring und Gesundheitswarnung einrichten' },
        effects: { budget: -30, happiness: 0, cleanliness: +8 },
        outcome: {
          what: { tr: 'Kıyı boyunca kayıt ağı kuruldu, yeni türlerin nerede göründüğü haritalandı ve zehirlenme vakaları azaldı.', en: 'A recording network along the coast mapped where new species appeared, and poisoning cases dropped.', de: 'Ein Meldenetz entlang der Küste kartierte neue Arten, Vergiftungsfälle gingen zurück.' },
          why: { tr: 'İstila bir kirlilik değil, biyoçeşitlilik sorunudur: ölçülmeden yönetilemez. Üstelik balon balığı zehirlidir, bu yüzden "yakala ve ye" basit bir çözüm değildir.', en: 'An invasion is a biodiversity problem rather than a pollution one: it cannot be managed without being measured. And pufferfish are poisonous, so catch-and-eat is not a simple answer.', de: 'Eine Invasion ist kein Verschmutzungs-, sondern ein Biodiversitätsproblem: ohne Messung nicht steuerbar. Zudem sind Kugelfische giftig, "fangen und essen" ist also keine einfache Lösung.' }
        }
      }
    ]
  },
  {
    id: 'hatay-belen-migration',
    regionId: 'mediterranean',
    seasons: [0, 2],
    title: { tr: "Belen Geçidi'nde Göç Mevsimi", en: 'Migration Season at Belen Pass', de: 'Zugzeit am Belen-Pass' },
    description: { tr: "Hatay-Belen, Türkiye'nin üç büyük süzülen kuş göç boğazından biri. 2015 ilkbaharında geçitte 50 binden fazla süzülen kuş sayıldı; bunların 46 binden fazlası leylekti. Geçide yakın türbinler göç pencerelerinde risk yaratıyor.", en: 'Belen in Hatay is one of Turkey\'s three great soaring-bird bottlenecks. Over 50,000 soaring birds were counted at the pass in spring 2015, more than 46,000 of them white storks. Turbines near the pass create a risk during the migration windows.', de: 'Belen in Hatay ist einer der drei großen Zugengpässe für Segelvögel in der Türkei. Im Frühjahr 2015 wurden am Pass über 50.000 Segelvögel gezählt, davon mehr als 46.000 Weißstörche. Turbinen nahe dem Pass bergen in den Zugfenstern ein Risiko.' },
    location: { provinces: ['Hatay'] },
    tags: { pollution: ['biodiversity', 'energy'], mechanisms: ['migration-bottleneck', 'curtailment'] },
    sources: [
      { label: 'Belen Geçidi süzülen kuş göçü sayımı, ilkbahar 2015 (Niğde ÖHÜ arşivi)', url: 'https://acikerisim.ohu.edu.tr/items/5f224e34-2217-4813-b497-6aedd243adb6', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Göç Pencerelerinde Türbinleri Durdur', en: 'Shut the Turbines During Migration Windows', de: 'Turbinen in den Zugfenstern abschalten' },
        effects: { budget: -60, happiness: 0, cleanliness: +15 },
        outcome: {
          what: { tr: 'Gözlemciler yoğun geçiş günlerinde türbinleri durdurdu; yıllık üretimin küçük bir kısmı kayboldu, çarpma olayları neredeyse bitti.', en: 'Observers stopped the turbines on heavy passage days: a small slice of annual output was lost and collisions all but ended.', de: 'Beobachter stoppten die Turbinen an Tagen starken Durchzugs: ein kleiner Teil der Jahresproduktion entfiel, Kollisionen hörten nahezu auf.' },
          why: { tr: 'Göç yıla yayılmaz, birkaç haftaya ve belirli hava koşullarına sıkışır. Riskin zamanda yoğunlaşması, üretimin küçük bir kısmını feda ederek etkinin büyük kısmını önlemeyi mümkün kılar.', en: 'Migration is not spread across the year: it compresses into a few weeks and particular weather. Because the risk concentrates in time, giving up a small share of output avoids most of the impact.', de: 'Der Zug verteilt sich nicht übers Jahr, er bündelt sich auf wenige Wochen und bestimmte Wetterlagen. Weil sich das Risiko zeitlich ballt, verhindert ein kleiner Produktionsverzicht den größten Teil der Wirkung.' }
        }
      },
      {
        text: { tr: 'Üretime Kesintisiz Devam Et', en: 'Keep Generating Without Interruption', de: 'Ohne Unterbrechung weiter erzeugen' },
        effects: { budget: +50, happiness: +5, cleanliness: -10 },
        outcome: {
          what: { tr: 'Santral tam kapasite çalıştı; göç mevsiminde türbin altlarında ölü leylekler bulundu.', en: 'The farm ran at full capacity, and dead storks were found under the turbines during the migration season.', de: 'Der Park lief mit voller Leistung; in der Zugzeit lagen tote Störche unter den Turbinen.' },
          why: { tr: 'Düşük karbonlu üretim, yerel etkisi yok demek değildir. Bir darboğazda yoğunlaşan popülasyonlarda kayıp bölgesel değil, göç yolunun tamamı için anlam taşır.', en: 'Low-carbon generation does not mean no local impact. Where populations funnel through a bottleneck, losses matter not just locally but for the whole flyway.', de: 'Kohlenstoffarme Erzeugung heißt nicht wirkungsfrei. Wo sich Populationen an einem Engpass bündeln, zählen Verluste für den gesamten Zugweg.' }
        }
      },
      {
        text: { tr: 'Türbinleri Geçidin Dışına Taşı', en: 'Move the Turbines Away From the Pass', de: 'Turbinen vom Pass wegverlegen' },
        effects: { budget: -140, happiness: -5, cleanliness: +22 },
        outcome: {
          what: { tr: 'Türbinler sökülüp göç hattının dışına kuruldu; maliyet yüksekti, yeni sahada rüzgar biraz daha zayıftı.', en: 'The turbines were dismantled and rebuilt off the flyway: expensive, and the wind at the new site was a little weaker.', de: 'Die Turbinen wurden abgebaut und abseits des Zugwegs neu errichtet: teuer, und der Wind am neuen Standort etwas schwächer.' },
          why: { tr: 'Bir rüzgar santralinde etkiyi belirleyen ilk karar yerdir; ikinci karar işletme biçimidir. Yer yanlış seçildiğinde, doğru işletme bile maliyeti tamamen kaldıramaz.', en: 'For a wind farm, the first decision that sets the impact is the site; the second is how it is operated. Choose the site badly and even good operation cannot remove the whole cost.', de: 'Bei einem Windpark bestimmt zuerst der Standort die Wirkung, dann die Betriebsweise. Ist der Standort falsch, hebt selbst guter Betrieb die Kosten nicht ganz auf.' }
        }
      }
    ]
  },
  {
    id: 'adana-stubble-burning',
    regionId: 'mediterranean',
    seasons: [1, 2],
    title: { tr: 'Anız Yakma Sorunu', en: 'Stubble Burning Problem', de: 'Problem der Stoppelfeldverbrennung' },
    description: { tr: 'Çukurova\'da hasat sonrası tarlalar yakılıyor, duman tüm şehri kapladı.', en: 'Fields in Çukurova are being burned after harvest, blanketing the whole city in smoke.', de: 'In Çukurova werden die Felder nach der Ernte abgebrannt, Rauch legt sich über die ganze Stadt.' },
    location: { provinces: ['Adana', 'Osmaniye', 'Mersin'], basin: 'Seyhan' },
    tags: { pollution: ['air', 'soil'] },
    choices: [
      {
        text: { tr: 'Ağır Cezalar Uygula', en: 'Impose Heavy Penalties', de: 'Hohe Strafen verhängen' },
        effects: { budget: +20, happiness: -10, cleanliness: +10 }
      },
      {
        text: { tr: 'Eğitim ve Makine Desteği Ver', en: 'Provide Training and Machinery Support', de: 'Schulungen und Maschinenförderung anbieten' },
        effects: { budget: -60, happiness: +15, cleanliness: +15 }
      }
    ]
  },

  // --- İÇ ANADOLU BÖLGESİ EKLEMELERİ ---
  {
    id: 'ankara-green-belt',
    regionId: 'anatolian',
    title: { tr: 'Yeşil Kuşak Projesi', en: 'Green Belt Project', de: 'Grüngürtel-Projekt' },
    description: { tr: 'Bozkırın ortasına yapay bir orman kuşağı oluşturma projesi gündemde.', en: 'A project to create an artificial forest belt in the middle of the steppe is on the table.', de: 'Ein Projekt zur Anlage eines künstlichen Waldgürtels mitten in der Steppe steht zur Debatte.' },
    location: { provinces: ['Ankara'] },
    tags: { pollution: ['landuse', 'air'] },
    choices: [
      {
        text: { tr: 'Büyük Bütçe Ayır', en: 'Allocate a Large Budget', de: 'Großzügiges Budget bereitstellen' },
        effects: { budget: -120, happiness: +20, cleanliness: +20 }
      },
      {
        text: { tr: 'Daha Küçük Parklar Yap', en: 'Build Smaller Parks Instead', de: 'Stattdessen kleinere Parks anlegen' },
        effects: { budget: -40, happiness: +5, cleanliness: +5 }
      }
    ]
  },

  // --- KARADENİZ BÖLGESİ EKLEMELERİ ---
  {
    id: 'blacksea-hes',
    regionId: 'blacksea',
    title: { tr: 'HES Protestoları', en: 'Hydroelectric Plant Protests', de: 'Proteste gegen das Wasserkraftwerk' },
    description: { tr: 'Yerel halk, derelerini kurutacak Hidroelektrik Santrali (HES) istemiyor.', en: 'Locals oppose the hydroelectric plant (HEPP) that would dry up their streams.', de: 'Die Anwohner lehnen das Wasserkraftwerk ab, das ihre Bäche austrocknen würde.' },
    location: { provinces: ['Rize', 'Artvin'] },
    tags: { pollution: ['energy', 'water', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Halkı Dinle, İptal Et', en: 'Listen to the Public, Cancel It', de: 'Auf die Bevölkerung hören und abbrechen' },
        effects: { budget: -90, happiness: +25, cleanliness: +10 }
      },
      {
        text: { tr: 'Güvenlik Güçleriyle İnşaatı Koru', en: 'Protect Construction with Security Forces', de: 'Bau mit Sicherheitskräften schützen' },
        effects: { budget: -30, happiness: -30, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'hazelnut-aflatoxin',
    regionId: 'blacksea',
    seasons: [2],
    title: { tr: 'Fındıkta Aflatoksin', en: 'Aflatoxin in the Hazelnuts', de: 'Aflatoxin in den Haselnüssen' },
    description: { tr: 'Fındık partileri AB sınırında geri çevriliyor. Bildirimlerde öne çıkan gerekçe zirai ilaç değil aflatoksin: nemli hasat ve depoda gelişen küflerin ürettiği toksin. AB sınırı fındıkta aflatoksin B1 için 5 µg/kg düzeyindedir.', en: 'Hazelnut consignments are being turned back at the EU border. The hazard named in the notifications is not pesticide residue but aflatoxin, a toxin from moulds that grow in damp harvest and storage. The EU limit for hazelnuts is 5 µg/kg of aflatoxin B1.', de: 'Haselnusslieferungen werden an der EU-Grenze zurückgewiesen. Der genannte Gefahrstoff ist nicht Pestizidrückstand, sondern Aflatoxin, ein Gift von Schimmeln aus feuchter Ernte und Lagerung. Der EU-Grenzwert liegt bei 5 µg/kg Aflatoxin B1.' },
    location: { provinces: ['Ordu', 'Giresun', 'Trabzon', 'Samsun'] },
    tags: { pollution: ['soil', 'waste'], mechanisms: ['mycotoxin', 'post-harvest-moisture'] },
    sources: [
      { label: 'FoodNavigator: RASFF bildirimlerinde Türkiye kaynaklı fındık ve aflatoksin', url: 'https://www.foodnavigator.com/Article/2017/11/28/RASFF-50-notifications-triggered-by-food-poisoning', status: 'partly-verified' },
      { label: 'Aflatoxin in hazelnuts: AB limitleri ve bildirim verileri (sektör sunumu)', url: 'https://nocciolare.it/wp-content/uploads/2024/11/7-Aflatoxin-Hazelnut-2024.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Kurutma ve Depolama Altyapısına Yatır', en: 'Invest in Drying and Storage', de: 'In Trocknung und Lagerung investieren' },
        effects: { budget: -100, happiness: +10, cleanliness: +10 },
        outcome: {
          what: { tr: 'Üreticiye kurutma betonu, nem ölçer ve havalandırmalı depo desteği verildi; iade oranı düştü.', en: 'Growers got drying floors, moisture meters and ventilated stores, and the rejection rate fell.', de: 'Erzeuger erhielten Trocknungsflächen, Feuchtemesser und belüftete Lager; die Rückweisungen gingen zurück.' },
          why: { tr: 'Aflatoksin tarlada değil, nemli kalan üründe oluşur. Nemi hasattan sonra hızla düşürmek toksinin oluşmasını baştan engeller.', en: 'Aflatoxin forms in produce that stays damp, not in the field. Dropping moisture quickly after harvest stops the toxin from forming at all.', de: 'Aflatoxin entsteht in feucht gebliebener Ware, nicht auf dem Feld. Schnelles Trocknen nach der Ernte verhindert die Bildung von vornherein.' }
        }
      },
      {
        text: { tr: 'Organik Tarıma Geçişi Zorunlu Tut', en: 'Mandate a Switch to Organic Farming', de: 'Umstellung auf Bio vorschreiben' },
        effects: { budget: -100, happiness: -10, cleanliness: +12 },
        outcome: {
          what: { tr: 'Üretici ilaç kullanımını bıraktı, toprak ve su için iyi oldu; sınırda iadeler sürdü.', en: 'Growers dropped pesticides, which helped soil and water, and the border rejections continued.', de: 'Die Erzeuger verzichteten auf Pestizide, gut für Boden und Wasser; die Rückweisungen gingen weiter.' },
          why: { tr: 'Doğru niyet, yanlış mekanizma: organik üretim pestisit kalıntısını azaltır, aflatoksini değil. Küf nemle ilgilidir ve organik üründe de gelişir.', en: 'Right intention, wrong mechanism: organic production cuts pesticide residue, not aflatoxin. Mould is about moisture and grows in organic produce just the same.', de: 'Richtige Absicht, falscher Mechanismus: Bio senkt Pestizidrückstände, nicht Aflatoxin. Schimmel hängt an der Feuchte und wächst auch in Bioware.' }
        }
      },
      {
        text: { tr: 'Yeni Pazarlar Ara', en: 'Look for New Markets', de: 'Neue Märkte suchen' },
        effects: { budget: -20, happiness: +5, cleanliness: -5 },
        delayed: [
          {
            inDays: 18,
            effects: { budget: -40 },
            message: { tr: 'Yeni pazar da aflatoksin denetimi başlattı; partiler yine geri döndü.', en: 'The new market started aflatoxin checks too, and the consignments came back again.', de: 'Auch der neue Markt prüft nun auf Aflatoxin; die Partien kamen erneut zurück.' }
          }
        ],
        outcome: {
          what: { tr: 'Daha gevşek limitleri olan pazarlara satış yapıldı; ürün satıldı, sorun yerinde kaldı.', en: 'The crop was sold into markets with looser limits: it moved, and the problem stayed put.', de: 'Die Ernte ging in Märkte mit lockereren Grenzwerten: verkauft, Problem geblieben.' },
          why: { tr: 'Limit değiştirince toksin değişmez. Aflatoksin kuvvetli bir karaciğer toksinidir; onu kimin yediği değişir sadece.', en: 'Changing the limit does not change the toxin. Aflatoxin is a potent liver toxin; all that changes is who eats it.', de: 'Ein anderer Grenzwert ändert das Gift nicht. Aflatoxin ist stark leberschädigend; es ändert sich nur, wer es isst.' }
        }
      }
    ]
  },

  // --- DOĞU ANADOLU BÖLGESİ EKLEMELERİ ---
  {
    id: 'van-pearl-mullet',
    regionId: 'eastern',
    seasons: [0, 1],
    title: { tr: 'İnci Kefali Göçü', en: 'The Pearl Mullet Run', de: 'Die Wanderung der Perlmaräne' },
    description: { tr: "İnci kefali, Van Gölü'nün sodalı suyunda yaşayıp yumurtlamak için tatlı su derelerine göç eden endemik bir balık. Göç için 15 Nisan-15 Temmuz arasında avlanma yasağı var; kaçak avcılık ve kuruyan dereler göçü aksatıyor.", en: 'The pearl mullet lives in the soda water of Lake Van but migrates into freshwater streams to spawn. A fishing ban runs from 15 April to 15 July for the migration, while poaching and drying streams disrupt it.', de: 'Die Perlmaräne lebt im Sodawasser des Van-Sees und wandert zum Laichen in Süßwasserbäche. Für die Wanderung gilt vom 15. April bis 15. Juli ein Fangverbot; Wilderei und austrocknende Bäche stören sie.' },
    location: { provinces: ['Van', 'Bitlis'], basin: 'Van Gölü' },
    tags: { pollution: ['biodiversity', 'water'], mechanisms: ['spawning-migration', 'seasonal-closure'] },
    sources: [
      { label: 'DHA: inci kefali üreme göçü ve av yasağı', url: 'https://www.dha.com.tr/foto-galeri/yagislar-yuz-guldurdu-inci-kefali-ureme-sezonuna-guclu-giriyor-2855384', status: 'partly-verified' },
      { label: "Vatan: Van'da 90 günlük av yasağı (15 Nisan-15 Temmuz)", url: 'https://www.gazetevatan.com/sehirler/van/vanda-90-gunluk-yasak-basladi-2363441', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Yasağı Dere Ağızlarında Fiilen Denetle', en: 'Actually Police the Ban at the Stream Mouths', de: 'Verbot an den Bachmündungen durchsetzen' },
        effects: { budget: -60, happiness: -10, cleanliness: +15 },
        outcome: {
          what: { tr: 'Ekipler göç boyunca dere ağızlarında nöbet tuttu; kaçak av azaldı, balıkçı tepkisi arttı.', en: 'Teams watched the stream mouths throughout the run: poaching fell and the fishing community pushed back.', de: 'Teams bewachten während der Wanderung die Bachmündungen: weniger Wilderei, mehr Unmut bei den Fischern.' },
          why: { tr: 'Darboğaz dere ağzıdır: balık orada yoğunlaşır ve en kolay avlanır. Yasağın işe yaraması, yazıldığı yerde değil, uygulandığı yerde belli olur.', en: 'The stream mouth is the bottleneck: the fish concentrate there and are easiest to catch. A ban proves itself where it is enforced, not where it is written.', de: 'Die Bachmündung ist der Engpass: Dort sammeln sich die Fische und sind am leichtesten zu fangen. Ein Verbot bewährt sich dort, wo es durchgesetzt wird.' }
        }
      },
      {
        text: { tr: 'Dere Akışını ve Balık Geçitlerini Onar', en: 'Restore Stream Flow and Fish Passes', de: 'Bachabfluss und Fischpässe instand setzen' },
        effects: { budget: -120, happiness: -5, cleanliness: +20 },
        outcome: {
          what: { tr: 'Sulama alımları göç penceresinde sınırlandı, eski bentlere geçit yapıldı; sürü yukarı havzaya ulaştı.', en: 'Irrigation withdrawals were capped during the run and passes were built at old weirs; the shoal reached the upper streams.', de: 'Entnahmen wurden während der Wanderung begrenzt und alte Wehre mit Pässen versehen; der Schwarm erreichte die Oberläufe.' },
          why: { tr: 'Tür sodalı gölde üreyemez; üremesi tatlı suya çıkmasına bağlıdır. Dere kurursa ya da önü kesilirse av yasağı tek başına yetmez, çünkü sorun avlanma değil erişimdir.', en: 'The species cannot spawn in soda water; reproduction depends on reaching fresh water. If the stream dries or is blocked, a fishing ban alone is not enough, because the problem is access rather than catch.', de: 'Die Art kann im Sodawasser nicht laichen; die Fortpflanzung hängt am Erreichen von Süßwasser. Trocknet der Bach aus oder ist er versperrt, genügt ein Fangverbot nicht, denn es geht um den Zugang.' }
        }
      },
      {
        text: { tr: 'Bu Sezon Bir Şey Yapma', en: 'Do Nothing This Season', de: 'In dieser Saison nichts tun' },
        effects: { budget: 0, happiness: +5, cleanliness: -15 },
        outcome: {
          what: { tr: 'Av sürdü, göç zayıf geçti ve ertesi yıl tezgaha gelen balık küçüldü.', en: 'Fishing continued, the run was weak, and the fish on the stalls were smaller the following year.', de: 'Der Fang lief weiter, die Wanderung blieb schwach, im Folgejahr waren die Fische kleiner.' },
          why: { tr: 'Göç eden balık, o yılın yumurtalarını taşır. Bir sezon kaybı bir sonraki yılın değil, birkaç yıl sonrasının stoğunu küçültür: etki gecikmeli görünür.', en: 'The migrating fish carry that year\'s eggs. A lost season shrinks the stock not next year but several years later: the effect shows up with a delay.', de: 'Die wandernden Fische tragen die Eier des Jahres. Eine verlorene Saison verkleinert den Bestand nicht im nächsten, sondern in einigen Jahren: Die Wirkung kommt verzögert.' }
        }
      }
    ]
  },

  // --- GÜNEYDOĞU ANADOLU BÖLGESİ EKLEMELERİ ---
  {
    id: 'urfa-solar',
    regionId: 'southeastern',
    title: { tr: 'Güneşin Başkenti', en: 'Capital of the Sun', de: 'Hauptstadt der Sonne' },
    description: { tr: 'Şanlıurfa\'nın yakıcı güneşi enerjiye dönüştürülebilir ama altyapı yetersiz.', en: 'Şanlıurfa’s scorching sun could be turned into energy, but infrastructure is lacking.', de: 'Şanlıurfas sengende Sonne könnte in Energie umgewandelt werden, doch die Infrastruktur fehlt.' },
    location: { provinces: ['Şanlıurfa'] },
    tags: { pollution: ['energy'] },
    choices: [
      {
        text: { tr: 'Altyapıyı Yenile ve Panel Kur', en: 'Upgrade Infrastructure and Install Panels', de: 'Infrastruktur ausbauen und Module installieren' },
        effects: { budget: -110, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Özel Sektörü Davet Et', en: 'Invite the Private Sector', de: 'Privatsektor einladen' },
        effects: { budget: +50, happiness: 0, cleanliness: +10 }
      }
    ]
  },
  {
    id: 'dust-transport',
    regionId: 'southeastern',
    seasons: [0, 2],
    title: { tr: 'Sınır Ötesi Toz Taşınımı', en: 'Cross-Border Dust Transport', de: 'Grenzüberschreitender Staubtransport' },
    description: { tr: 'İlkbahar ve sonbaharda çöl tozu bölgeye ulaşıp PM10 değerlerini yükseltiyor. Model çalışmaları kaynakları Sahra, Suriye ve Arabistan çölleri olarak gösteriyor: toz, hava sistemleriyle yüzlerce kilometre taşınıyor.', en: 'Desert dust reaches the region in spring and autumn and pushes PM10 up. Modelling traces the sources to the Sahara, the Syrian desert and the Arabian Peninsula: the dust travels hundreds of kilometres with weather systems.', de: 'Im Frühjahr und Herbst erreicht Wüstenstaub die Region und treibt die PM10-Werte hoch. Modelle verweisen auf Sahara, Syrische Wüste und Arabische Halbinsel: Der Staub zieht mit Wettersystemen Hunderte Kilometer weit.' },
    location: { provinces: ['Şanlıurfa', 'Mardin', 'Diyarbakır'] },
    tags: { pollution: ['air'], mechanisms: ['long-range-transport', 'exposure-reduction'] },
    sources: [
      { label: "Şanlıurfa'yı etkileyen toz taşınımı kaynakları (YÖK tez arşivi, HYSPLIT analizi)", url: 'https://acikbilim.yok.gov.tr/handle/20.500.12812/92211', status: 'verified' },
      { label: 'Güneydoğu Anadolu hava kalitesi analizi (Ankara Üniv. Çevrebilim dergisi)', url: 'https://dergipark.org.tr/tr/pub/aucevrebilim/article/477021', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Erken Uyarı ve Sağlık Danışmanlığı Kur', en: 'Set Up Early Warning and Health Advice', de: 'Frühwarnung und Gesundheitsberatung aufbauen' },
        effects: { budget: -30, happiness: +15, cleanliness: 0 },
        outcome: {
          what: { tr: 'Toz günleri önceden duyuruldu; okul bahçesi etkinlikleri ertelendi, astım hastaları ilaçlarını hazırladı, acil başvuruları azaldı.', en: 'Dust days were announced in advance: outdoor school activities were postponed, asthma patients prepared their medication and emergency visits fell.', de: 'Staubtage wurden vorab angekündigt: Aktivitäten im Freien verschoben, Asthmakranke vorbereitet, weniger Notaufnahmen.' },
          why: { tr: 'Toz sınır ötesinden sinoptik ölçekte gelir; kaynağı yerelde kapatılamaz. Kazanç, kirliliği değil maruziyeti azaltmaktan gelir.', en: 'The dust arrives from across the border at synoptic scale; the source cannot be switched off locally. The gain comes from reducing exposure rather than the pollution itself.', de: 'Der Staub kommt grenzüberschreitend im synoptischen Maßstab; die Quelle ist lokal nicht abstellbar. Der Gewinn liegt darin, die Exposition zu senken, nicht die Verschmutzung.' }
        }
      },
      {
        text: { tr: 'Yerel Ağaçlandırma Bariyeri Kur', en: 'Build a Local Tree Barrier', de: 'Lokalen Baumriegel pflanzen' },
        effects: { budget: -80, happiness: +12, cleanliness: +6 },
        outcome: {
          what: { tr: 'Kuşak dikildi ve yıllar içinde yerel toprak erozyonunu azalttı; toz taşınımı günlerinde PM10 yine tavan yaptı.', en: 'The belt was planted and cut local soil erosion over the years, while PM10 still peaked on transport days.', de: 'Der Gürtel wurde gepflanzt und verringerte über Jahre die lokale Bodenerosion; an Transporttagen stieg PM10 dennoch stark.' },
          why: { tr: 'Ağaç kuşağı yerel toz kalkışını ve erozyonu azaltır, hava sistemiyle kilometrelerce yükseklikten gelen çöl tozunu durduramaz. Doğru önlem, yanlış ölçek.', en: 'A tree belt reduces local soil loss and local dust lift, but cannot stop desert dust arriving kilometres up with a weather system. Right measure, wrong scale.', de: 'Ein Baumriegel mindert lokale Erosion und lokalen Staub, hält aber keinen Wüstenstaub auf, der kilometerhoch mit dem Wetter kommt. Richtige Maßnahme, falscher Maßstab.' }
        }
      },
      {
        text: { tr: 'Bölgesel İşbirliği Başlat', en: 'Start Regional Cooperation', de: 'Regionale Zusammenarbeit beginnen' },
        effects: { budget: -50, happiness: +5, cleanliness: +10 },
        outcome: {
          what: { tr: 'Komşu ülkelerle ortak izleme ve arazi ıslahı görüşmeleri başladı; ilk sonuçlar yıllar sonrasına işaret ediyor.', en: 'Joint monitoring and land-restoration talks began with neighbouring countries, with first results years away.', de: 'Mit den Nachbarländern begannen Gespräche über gemeinsames Monitoring und Landsanierung; erste Ergebnisse liegen Jahre entfernt.' },
          why: { tr: 'Kaynak başka ülkenin sınırları içindeyse, kalıcı çözüm de oradadır. Sınır ötesi kirlilikte tek taraflı önlem maruziyeti yönetir, kaynağı yalnızca ortak çalışma değiştirir.', en: 'If the source sits inside another country, so does the lasting fix. With transboundary pollution a one-sided measure manages exposure; only joint work changes the source.', de: 'Liegt die Quelle in einem anderen Land, liegt dort auch die dauerhafte Lösung. Bei grenzüberschreitender Verschmutzung steuert einseitiges Handeln nur die Exposition.' }
        }
      }
    ]
  },
  // --- Bölgesel Olaylar ---

  // Karadeniz (Black Sea)
  {
    id: 'rize-tea-landslide',
    regionId: 'blacksea',
    seasons: [1, 2],
    title: { tr: 'Rize\'de Heyelan Riski', en: 'Landslide Risk in Rize', de: 'Erdrutschgefahr in Rize' },
    description: { tr: 'Aşırı yağışlar Rize\'deki çay bahçelerinde heyelan riskini artırdı.', en: 'Heavy rainfall has raised the landslide risk in Rize’s tea gardens.', de: 'Starkregen hat die Erdrutschgefahr in Rizes Teegärten erhöht.' },
    location: { provinces: ['Rize'] },
    tags: { pollution: ['hazard', 'soil'] },
    choices: [
      {
        text: { tr: 'İstinat Duvarları Ör', en: 'Build Retaining Walls', de: 'Stützmauern errichten' },
        effects: { budget: -80, happiness: +10, cleanliness: 0 }
      },
      {
        text: { tr: 'Doğal Akışına Bırak', en: 'Let It Run Its Natural Course', de: 'Der Natur ihren Lauf lassen' },
        effects: { budget: 0, happiness: -20, cleanliness: -5 }
      }
    ]
  },

  // Marmara
  {
    id: 'istanbul-mucilage',
    regionId: 'marmara',
    seasons: [0, 1],
    title: { tr: 'Müsilaj Kabusu', en: 'Sea Snot Nightmare', de: 'Albtraum Meeresschleim' },
    description: { tr: "Marmara'nın yüzeyini müsilaj kapladı. Asıl sürükleyici, arıtılmadan ya da yetersiz arıtılarak denize verilen atıksudaki azot ve fosfor; ısınan ve tabakalaşan su bunu büyütüyor.", en: 'Mucilage has covered the surface of the Sea of Marmara. The real driver is nitrogen and phosphorus in wastewater that reaches the sea untreated or barely treated; warm, stratified water amplifies it.', de: 'Schleim bedeckt das Marmarameer. Treiber sind Stickstoff und Phosphor aus Abwasser, das ungeklärt oder kaum geklärt ins Meer gelangt; warmes, geschichtetes Wasser verstärkt das.' },
    location: { provinces: ['İstanbul', 'Kocaeli', 'Tekirdağ'], basin: 'Marmara Denizi' },
    tags: { pollution: ['marine', 'water'], mechanisms: ['eutrophication', 'nutrient-loading'] },
    sources: [
      { label: 'AA: Marmara Denizi Eylem Planı (22 madde, Haziran 2021)', url: 'https://www.aa.com.tr/en/environment/turkey-unveils-action-plan-to-clean-sea-of-marmara/2265768', status: 'verified' },
      { label: 'TÜİK Su ve Atıksu İstatistikleri 2024: arıtma ile hizmet verilen belediye nüfusu %76,9', url: 'https://www.alomaliye.com/2025/12/09/su-ve-atiksu-istatistikleri-2024/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Yüzeyi Topla (Acil Temizlik)', en: 'Skim the Surface (Emergency Cleanup)', de: 'Oberfläche abschöpfen (Notreinigung)' },
        effects: { budget: -150, happiness: +20, cleanliness: +10 },
        delayed: [
          {
            inDays: 25,
            effects: { cleanliness: -15 },
            message: { tr: 'Marmara yeniden müsilajla kaplandı: besin yükü hiç azalmamıştı.', en: 'Mucilage has covered the Marmara again: the nutrient load never went down.', de: 'Das Marmarameer ist wieder voller Schleim: Die Nährstofffracht war nie gesunken.' }
          }
        ],
        outcome: {
          what: { tr: 'Yüzey birkaç haftada temizlendi, görüntü düzeldi ve tepkiler dindi. Ertesi yaz müsilaj geri geldi.', en: 'The surface was cleared within weeks, the view improved and the outcry died down. The mucilage returned the next summer.', de: 'Die Oberfläche war in Wochen geräumt, der Anblick besser, der Protest verstummte. Im nächsten Sommer kam der Schleim zurück.' },
          why: { tr: 'Toplama belirtiyi alır, nedeni değil: azot ve fosfor yükü denize girmeye devam ettiği sürece su ısınınca plankton yeniden patlar.', en: 'Skimming removes the symptom, not the cause: while the nitrogen and phosphorus load keeps entering the sea, the plankton bloom returns as soon as the water warms.', de: 'Abschöpfen beseitigt das Symptom, nicht die Ursache: solange Stickstoff und Phosphor weiter ins Meer gelangen, blüht das Plankton bei Erwärmung erneut auf.' }
        }
      },
      {
        text: { tr: 'İleri Biyolojik Arıtmaya Geç', en: 'Switch to Advanced Biological Treatment', de: 'Auf weitergehende biologische Reinigung umstellen' },
        effects: { budget: -200, happiness: -5, cleanliness: +25 },
        outcome: {
          what: { tr: 'Tesislerin dönüşümü yıllar sürdü ve bütçeyi zorladı; denize giden azot yükü kalıcı olarak düştü.', en: 'Converting the plants took years and strained the budget, but the nitrogen load reaching the sea fell for good.', de: 'Der Umbau der Anlagen dauerte Jahre und belastete den Haushalt, doch die Stickstofffracht ins Meer sank dauerhaft.' },
          why: { tr: 'Müsilajın yakıtı besin tuzlarıdır. 2021 eylem planının merkezinde de mevcut tesisleri ileri biyolojik arıtmaya çevirmek ve azotu yaklaşık %40 azaltmak vardı.', en: 'Nutrients are what feed mucilage. Converting existing plants to advanced biological treatment and cutting nitrogen by roughly 40% was the core of the 2021 action plan too.', de: 'Nährstoffe sind der Treibstoff des Schleims. Auch der Aktionsplan von 2021 setzte auf den Umbau bestehender Anlagen und rund 40% weniger Stickstoff.' }
        }
      },
      {
        text: { tr: 'Havzadaki Tarım ve Sanayi Yükünü Sınırla', en: 'Limit the Farm and Industry Load in the Basin', de: 'Fracht aus Landwirtschaft und Industrie begrenzen' },
        effects: { budget: -80, happiness: -15, cleanliness: +15 },
        outcome: {
          what: { tr: 'Gübre ve sanayi deşarjı denetimi çiftçiyi ve sanayiciyi kızdırdı; havzadan gelen yük azaldı.', en: 'Policing fertiliser use and industrial discharge angered farmers and factories alike, and the load coming off the basin fell.', de: 'Die Kontrolle von Dünger und Industrieeinleitungen verärgerte Bauern wie Betriebe, doch die Fracht aus dem Einzugsgebiet sank.' },
          why: { tr: 'Denize giden besin yükünün bir kısmı borudan değil, havzadaki tarladan ve küçük işletmeden gelir; yalnızca tesisleri yenilemek bu kısmı yakalayamaz.', en: 'Part of the nutrient load does not arrive through a pipe but from fields and small workshops across the basin; upgrading treatment plants alone never catches it.', de: 'Ein Teil der Nährstofffracht kommt nicht aus einem Rohr, sondern von Feldern und Kleinbetrieben im Einzugsgebiet; der Anlagenumbau allein erfasst ihn nicht.' }
        }
      }
    ]
  },
  {
    id: 'ergene-textile-dye',
    regionId: 'marmara',
    title: { tr: 'Ergene Nehri ve Tekstil Boyası', en: 'The Ergene and the Dye Houses', de: 'Die Ergene und die Färbereien' },
    description: { tr: "Trakya'nın tekstil ve deri sanayisi ile kentlerin atıksuyu aynı nehre, Ergene'ye gidiyor. TBMM'de sunulan rakamlara göre nehre günde yaklaşık 460 bin m³ sanayi ve 240 bin m³ evsel atıksu veriliyor.", en: 'The textile and leather industry of Thrace and the region\'s urban sewage both drain into one river, the Ergene. Figures presented in parliament put the daily load at about 460,000 m³ of industrial and 240,000 m³ of domestic wastewater.', de: 'Die Textil- und Lederindustrie Thrakiens und die Abwässer der Städte fließen in denselben Fluss, die Ergene. Im Parlament vorgelegte Zahlen nennen täglich rund 460.000 m³ Industrie- und 240.000 m³ Hausabwasser.' },
    location: { provinces: ['Tekirdağ', 'Edirne', 'Kırklareli'], basin: 'Meriç-Ergene' },
    tags: { pollution: ['water', 'marine'], mechanisms: ['pollution-displacement', 'joint-treatment'] },
    sources: [
      { label: "Medyascope: TBMM'de sunulan Ergene deşarj rakamları", url: 'https://medyascope.tv/2021/10/21/mecliste-musilaj-tartisilmaya-devam-ediyor-prof-dr-lokman-hakan-tecer-ergene-nehrine-gunluk-700-bin-metrekupluk-bir-atik-su-desarji-soz-konusu/', status: 'partly-verified' },
      { label: 'Habertürk: Ergene Havzası koruma planı ve derin deşarj tartışması', url: 'https://www.haberturk.com/dikkat-ceken-ergene-uyarisi-3669603', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'OSB Ortak Arıtmasını İleri Kademeye Çıkar', en: 'Upgrade the Shared Industrial Treatment Plant', de: 'Gemeinsame Industriekläranlage aufrüsten' },
        effects: { budget: -120, happiness: -5, cleanliness: +25 },
        outcome: {
          what: { tr: 'Organize sanayi bölgelerinin ortak tesisi ileri arıtmaya geçti; boya yükü ve renk nehirde gözle görülür biçimde azaldı.', en: 'The industrial zones\' shared plant moved to advanced treatment, and the dye load and colour in the river visibly dropped.', de: 'Die gemeinsame Anlage der Industriegebiete ging auf weitergehende Reinigung über; Farbfracht und Färbung im Fluss gingen sichtbar zurück.' },
          why: { tr: 'Yük nehre girmeden tutulursa havzanın tamamı kazanır. Ortak tesis, tek tek küçük atölyelerin kuramayacağı arıtma kademesini ölçek sayesinde mümkün kılar.', en: 'Catch the load before it reaches the river and the whole basin gains. A shared plant makes a treatment stage possible, through scale, that no single small workshop could build.', de: 'Wird die Fracht vor dem Fluss abgefangen, gewinnt das ganze Einzugsgebiet. Die Gemeinschaftsanlage ermöglicht durch Größe eine Reinigungsstufe, die kein kleiner Betrieb allein schafft.' }
        }
      },
      {
        text: { tr: 'Derin Deniz Deşarj Hattına Bağla', en: 'Pipe It to a Deep-Sea Outfall', de: 'An eine Tiefwassereinleitung anschließen' },
        effects: { budget: -90, happiness: +10, cleanliness: +5 },
        delayed: [
          {
            inDays: 20,
            effects: { cleanliness: -12 },
            message: { tr: 'Deşarj hattının çıkışında Marmara suyundaki besin yükü yükseldi.', en: 'Nutrient levels in the Marmara have risen around the outfall.', de: 'Rund um die Einleitung sind die Nährstoffwerte im Marmarameer gestiegen.' }
          }
        ],
        outcome: {
          what: { tr: 'Hat devreye girdi; nehirdeki koku ve renk azaldı, aynı yük bu kez boruyla denize taşındı.', en: 'The pipeline went live: the smell and colour in the river eased while the same load now travelled to the sea instead.', de: 'Die Leitung ging in Betrieb: Geruch und Färbung im Fluss nahmen ab, dieselbe Fracht ging nun ins Meer.' },
          why: { tr: 'Deşarj hattı yükü nehirden alır ama yok etmez: azot, fosfor ve tuz denize gider. Kirliliğin yer değiştirmesi, arıtılması değildir, ve Marmara\'daki müsilajın yakıtı tam da bu besin yüküdür.', en: 'An outfall takes the load off the river without removing it: the nitrogen, phosphorus and salt go to the sea. Displacing pollution is not treating it, and that nutrient load is exactly what feeds mucilage in Marmara.', de: 'Eine Fernleitung nimmt die Fracht aus dem Fluss, beseitigt sie aber nicht: Stickstoff, Phosphor und Salz gehen ins Meer. Verlagerung ist keine Reinigung, und genau diese Nährstofffracht nährt den Schleim im Marmarameer.' }
        }
      },
      {
        text: { tr: 'Küçük Atölyeleri Zorlama', en: 'Spare the Small Workshops', de: 'Kleinbetriebe verschonen' },
        effects: { budget: +20, happiness: +5, cleanliness: -20 },
        outcome: {
          what: { tr: 'Atölyeler üretime devam etti ve istihdam korundu; nehirdeki renk değişimi aşağı havzadaki tarım sulamasına kadar ulaştı.', en: 'The workshops kept running and jobs were safe; the colour in the river reached as far as the irrigation intakes downstream.', de: 'Die Betriebe liefen weiter, Arbeitsplätze blieben; die Verfärbung reichte bis zu den Bewässerungsentnahmen flussabwärts.' },
          why: { tr: 'Nehir kirliliği aşağı akar: yukarıdaki küçük bir deşarj, aşağıda içme suyu, sulama ve balıkçılık olarak karşımıza çıkar. Maliyetin kaçtığı yer, sorumluluğun bittiği yer değildir.', en: 'River pollution flows downhill: a small discharge upstream reappears downstream as drinking water, irrigation and fisheries. Where the cost is avoided is not where the responsibility ends.', de: 'Flussverschmutzung fließt abwärts: Eine kleine Einleitung oben erscheint unten als Trinkwasser, Bewässerung und Fischerei. Wo Kosten vermieden werden, endet die Verantwortung nicht.' }
        }
      }
    ]
  },

  // Ege (Aegean)
  {
    id: 'aegean-geothermal-reinjection',
    regionId: 'aegean',
    title: { tr: 'Jeotermalde Reenjeksiyon Tartışması', en: 'The Geothermal Reinjection Debate', de: 'Streit um die Reinjektion' },
    description: { tr: 'Büyük Menderes grabenindeki jeotermal santraller düşük karbonlu elektrik üretiyor. Kızıldere ölçümlerinde nehre verilen jeotermal atık suda litrede 24 mg\'a varan bor saptandı; çalışma tek uygulanabilir çözüm olarak reenjeksiyonu gösteriyor.', en: 'Geothermal plants in the Büyük Menderes graben produce low-carbon power. Measurements at Kızıldere found up to 24 mg/l of boron in the spent fluid discharged to the river, and the study points to reinjection as the only workable fix.', de: 'Geothermiekraftwerke im Büyük-Menderes-Graben erzeugen kohlenstoffarmen Strom. In Kızıldere wurden bis zu 24 mg/l Bor im eingeleiteten Thermalwasser gemessen; die Studie nennt Reinjektion als einzige praktikable Lösung.' },
    location: { provinces: ['Aydın', 'Denizli', 'Manisa'], basin: 'Büyük Menderes' },
    tags: { pollution: ['water', 'energy', 'soil'], mechanisms: ['brine-discharge', 'reinjection'] },
    sources: [
      { label: 'Boron pollution due to geothermal wastewater discharge into the Büyük Menderes river', url: 'https://www.inderscience.com/info/inarticle.php?artid=3741', status: 'verified' },
      { label: 'Kızıldere jeotermal projesinin çevresel etkileri (Geothermics, 2005)', url: 'https://avesis.hacettepe.edu.tr/yayin/3e3e2b10-d38c-4f38-a094-b2a692b0d878/developmental-and-environmental-effects-of-the-kizildere-geothermal-power-project-turkey', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Reenjeksiyonu Zorunlu Kıl', en: 'Make Reinjection Mandatory', de: 'Reinjektion vorschreiben' },
        effects: { budget: -80, happiness: +5, cleanliness: +20 },
        outcome: {
          what: { tr: 'Santraller atık suyu rezervuara geri basmak zorunda kaldı; yatırım maliyeti arttı, nehirdeki bor düştü.', en: 'The plants had to pump spent fluid back into the reservoir: capital costs rose and boron levels in the river fell.', de: 'Die Kraftwerke mussten das Thermalwasser zurückpressen: höhere Investitionen, sinkende Borwerte im Fluss.' },
          why: { tr: 'Jeotermal akışkan düşük karbonlu ama tuzlu ve borludur. Reenjeksiyon onu üretildiği derinliğe geri verir; yüzey deşarjı ise aynı suyu sulama suyuna karıştırır.', en: 'Geothermal fluid is low-carbon but salty and boron-rich. Reinjection returns it to the depth it came from; surface discharge mixes the same water into irrigation supply.', de: 'Thermalwasser ist kohlenstoffarm, aber salz- und borhaltig. Reinjektion bringt es in die Tiefe zurück; Oberflächeneinleitung mischt es ins Bewässerungswasser.' }
        }
      },
      {
        text: { tr: 'Yüzey Deşarjına İzin Ver, Sadece İzle', en: 'Allow Surface Discharge, Just Monitor It', de: 'Oberflächeneinleitung erlauben, nur überwachen' },
        effects: { budget: +40, happiness: -5, cleanliness: -15 },
        outcome: {
          what: { tr: 'Ölçüm istasyonları kuruldu ve bor değerleri düzenli olarak kaydedildi; değerler yükselmeye devam etti.', en: 'Monitoring stations went in and boron values were logged regularly. The values kept climbing.', de: 'Messstationen wurden errichtet und Borwerte regelmäßig erfasst. Die Werte stiegen weiter.' },
          why: { tr: 'İzleme bir önlem değil, bir ölçü aletidir. Bor bitkiler için düşük derişimlerde bile toksiktir ve sulama suyuyla tarlaya taşınır.', en: 'Monitoring is an instrument, not a measure. Boron is toxic to plants even at low concentrations and travels onto fields with irrigation water.', de: 'Überwachung ist ein Messgerät, keine Maßnahme. Bor ist für Pflanzen schon in geringen Konzentrationen giftig und gelangt mit dem Bewässerungswasser aufs Feld.' }
        }
      },
      {
        text: { tr: 'Üretimi Durdur', en: 'Shut the Plants Down', de: 'Kraftwerke stilllegen' },
        effects: { budget: -40, happiness: -15, cleanliness: +10 },
        outcome: {
          what: { tr: 'Deşarj durdu, bölgedeki üretim ve istihdam da durdu; elektrik açığı şebekeden kapandı.', en: 'The discharge stopped, and so did local generation and jobs; the shortfall was covered from the grid.', de: 'Die Einleitung endete, ebenso Erzeugung und Arbeitsplätze vor Ort; die Lücke deckte das Netz.' },
          why: { tr: 'Sorun jeotermalin kendisi değil, akışkanın nasıl yönetildiğidir. Kaynağı kapatmak düşük karbonlu üretimi de kapatır: teknoloji değil, uygulama seçimi tartışılıyordu.', en: 'The problem was never geothermal itself but how the fluid is handled. Closing the source closes the low-carbon generation with it: the argument was about practice, not technology.', de: 'Das Problem ist nicht die Geothermie, sondern der Umgang mit dem Fluid. Die Quelle zu schließen beendet auch die kohlenstoffarme Erzeugung: Es ging um die Praxis, nicht um die Technik.' }
        }
      }
    ]
  },

  // Akdeniz (Mediterranean)
  {
    id: 'antalya-caretta',
    regionId: 'mediterranean',
    seasons: [1],
    title: { tr: 'Caretta Caretta Yuvaları', en: 'Loggerhead Turtle Nests', de: 'Nistplätze der Unechten Karettschildkröte' },
    description: { tr: 'Antalya sahillerinde otel inşaatı kaplumbağa yuvalarını tehdit ediyor.', en: 'Hotel construction on Antalya’s beaches is threatening sea turtle nesting sites.', de: 'Hotelbauten an Antalyas Stränden bedrohen die Nistplätze der Meeresschildkröten.' },
    location: { provinces: ['Antalya', 'Muğla'] },
    tags: { pollution: ['biodiversity', 'landuse', 'light'] },
    choices: [
      {
        text: { tr: 'İnşaatı Durdur', en: 'Halt Construction', de: 'Bau stoppen' },
        effects: { budget: -100, happiness: +15, cleanliness: +10 }
      },
      {
        text: { tr: 'Turizme Öncelik Ver', en: 'Prioritize Tourism', de: 'Tourismus Vorrang geben' },
        effects: { budget: +150, happiness: -10, cleanliness: -5 }
      }
    ]
  },

  // İç Anadolu (Anatolian)
  {
    id: 'ankara-drought',
    regionId: 'anatolian',
    title: { tr: 'Tuz Gölü Kuruyor', en: 'Lake Tuz Is Drying Up', de: 'Der Tuzsee trocknet aus' },
    description: { tr: 'Bilinçsiz sulama Tuz Gölü\'nü yok olma noktasına getirdi.', en: 'Reckless irrigation has brought Lake Tuz to the brink of disappearing.', de: 'Rücksichtslose Bewässerung hat den Tuzsee an den Rand des Verschwindens gebracht.' },
    location: { provinces: ['Aksaray', 'Konya', 'Ankara'], basin: 'Konya Kapalı Havzası' },
    tags: { pollution: ['water', 'groundwater', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Vahşi Sulamayı Yasakla', en: 'Ban Unregulated Irrigation', de: 'Unregulierte Bewässerung verbieten' },
        effects: { budget: -30, happiness: -10, cleanliness: +10 }
      },
      {
        text: { tr: 'Çiftçiyi Destekle (Suya Devam)', en: 'Support the Farmers (Keep the Water Flowing)', de: 'Landwirte unterstützen (Wasser weiter fließen lassen)' },
        effects: { budget: +20, happiness: +10, cleanliness: -20 }
      }
    ]
  },

  // Doğu Anadolu (Eastern)
  {
    id: 'erzurum-snow',
    regionId: 'eastern',
    seasons: [3],
    title: { tr: 'Yollar Kapandı', en: 'Roads Closed', de: 'Straßen gesperrt' },
    description: { tr: 'Erzurum\'da yoğun kar yağışı köy yollarını kapattı. Hasta nakli gerekiyor.', en: 'Heavy snowfall in Erzurum has closed village roads. Patients need to be transported.', de: 'Starker Schneefall in Erzurum hat die Dorfstraßen gesperrt. Patienten müssen transportiert werden.' },
    location: { provinces: ['Erzurum', 'Kars', 'Ardahan'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Helikopter Ambulans Gönder', en: 'Send a Helicopter Ambulance', de: 'Rettungshubschrauber entsenden' },
        effects: { budget: -120, happiness: +25, cleanliness: 0 }
      },
      {
        text: { tr: 'Kar Küreme Ekiplerini Bekle', en: 'Wait for the Snowplow Crews', de: 'Auf die Schneeräumtrupps warten' },
        effects: { budget: -20, happiness: -10, cleanliness: 0 }
      }
    ]
  },

  // Güneydoğu Anadolu (Southeastern)
  {
    id: 'gap-dam',
    regionId: 'southeastern',
    title: { tr: 'Baraj Suları Yükseliyor', en: 'Dam Waters Are Rising', de: 'Der Stausee steigt' },
    description: { tr: 'Yeni baraj antik bir kenti sular altında bırakmak üzere.', en: 'The new dam is about to submerge an ancient city.', de: 'Der neue Staudamm droht, eine antike Stadt zu überfluten.' },
    location: { provinces: ['Batman', 'Mardin', 'Gaziantep'], basin: 'Dicle' },
    tags: { pollution: ['heritage', 'water', 'energy'] },
    choices: [
      {
        text: { tr: 'Eserleri Taşı (Müze Yap)', en: 'Relocate the Artifacts (Build a Museum)', de: 'Artefakte umsiedeln (Museum errichten)' },
        effects: { budget: -200, happiness: +10, cleanliness: 0 }
      },
      {
        text: { tr: 'Barajı Doldur (Enerji Lazım)', en: 'Fill the Dam (Energy Is Needed)', de: 'Staudamm fluten (Energie wird gebraucht)' },
        effects: { budget: +150, happiness: -20, cleanliness: -5 }
      }
    ]
  },

  // --- Yeni Eklenen Bölgesel Olaylar ---

  // Marmara
  {
    id: 'bursa-smog',
    regionId: 'marmara',
    seasons: [3],
    title: { tr: 'Sanayi Hava Kirliliği', en: 'Industrial Air Pollution', de: 'Industrielle Luftverschmutzung' },
    description: { tr: 'Bursa\'da sanayi tesisleri nedeniyle hava kirliliği alarm seviyesine ulaştı.', en: 'Air pollution from industrial facilities in Bursa has reached alarming levels.', de: 'Die Luftverschmutzung durch Industrieanlagen in Bursa hat alarmierende Werte erreicht.' },
    location: { provinces: ['Bursa'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Filtre Zorunluluğu Getir', en: 'Mandate Emission Filters', de: 'Abgasfilter vorschreiben' },
        effects: { budget: -50, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'Üretime Ara Verdir', en: 'Suspend Production', de: 'Produktion aussetzen' },
        effects: { budget: -120, happiness: -15, cleanliness: +25 }
      }
    ]
  },

  // Ege
  {
    id: 'aegean-olive-vs-lignite',
    regionId: 'aegean',
    title: { tr: 'Zeytinlik mi, Linyit mi?', en: 'Olive Grove or Lignite?', de: 'Olivenhain oder Braunkohle?' },
    description: { tr: "Manisa-Yırca'da 2014'te bir termik santral projesi için yaklaşık 6 bin zeytin ağacı kesildi; mahkeme santralin ÇED olumlu kararını daha sonra iptal etti. Aynı tartışma 2023'te Muğla-Akbelen ormanında yeniden yaşandı.", en: 'In Yırca, Manisa, around 6,000 olive trees were cut in 2014 for a coal plant project; a court later annulled the plant\'s environmental approval. The same argument returned at Akbelen forest in Muğla in 2023.', de: 'In Yırca (Manisa) wurden 2014 rund 6.000 Olivenbäume für ein Kohlekraftwerksprojekt gefällt; ein Gericht hob die Umweltgenehmigung später auf. 2023 wiederholte sich der Streit im Wald von Akbelen in Muğla.' },
    location: { provinces: ['Manisa', 'Muğla'] },
    tags: { pollution: ['landuse', 'energy', 'air'], mechanisms: ['irreversibility'] },
    sources: [
      { label: 'Cumhuriyet: Yırca\'da zeytin ağaçlarının kesilmesi (Kasım 2014)', url: 'https://www.cumhuriyet.com.tr/haber/bile-bile-kesmisler-139223', status: 'partly-verified' },
      { label: 'BirGün: Yırca santral projesine ÇED iptali', url: 'https://www.birgun.net/haber/kolin-in-yirca-daki-santral-projesine-gec-gelen-ced-iptali-83767', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Zeytinlikleri Koru', en: 'Protect the Olive Groves', de: 'Olivenhaine schützen' },
        effects: { budget: -30, happiness: +20, cleanliness: +10 },
        outcome: {
          what: { tr: 'Ağaçlar yerinde kaldı; köyün geçim kaynağı korundu, bölgeye beklenen yatırım gelmedi.', en: 'The trees stayed, the village kept its livelihood and the promised investment went elsewhere.', de: 'Die Bäume blieben, das Dorf behielt seine Lebensgrundlage, die erhoffte Investition kam nicht.' },
          why: { tr: 'Asırlık bir zeytinlik onlarca yılda yetişir: kaybı pratikte geri döndürülemez, oysa santral başka bir sahada kurulabilir.', en: 'A century-old grove takes decades to grow: losing it is effectively irreversible, while a plant can be sited somewhere else.', de: 'Ein hundertjähriger Hain wächst über Jahrzehnte: Sein Verlust ist praktisch unumkehrbar, ein Kraftwerk lässt sich anderswo bauen.' }
        }
      },
      {
        text: { tr: 'Kesime İzin Ver', en: 'Allow the Felling', de: 'Fällung genehmigen' },
        effects: { budget: +120, happiness: -25, cleanliness: -20 },
        outcome: {
          what: { tr: 'Ağaçlar kesildi ve kasaya para girdi; köy uzun bir hukuk mücadelesine başladı.', en: 'The trees came down and money came in; the village began a long legal fight.', de: 'Die Bäume fielen, Geld floss; das Dorf begann einen langen Rechtsstreit.' },
          why: { tr: 'Linyit yakmak hem ocak sahasını hem havayı etkiler. Üstelik kesim bir kez yapıldığında, sonradan gelen mahkeme kararı sahada bir şey geri getirmez.', en: 'Burning lignite affects both the mine site and the air. And once the felling is done, a later court ruling brings nothing back on the ground.', de: 'Braunkohle betrifft Tagebau und Luft zugleich. Ist gefällt, bringt ein späteres Urteil vor Ort nichts zurück.' }
        }
      },
      {
        text: { tr: 'Yargı Süreci Bitene Kadar İzni Beklet', en: 'Hold the Permit Until the Courts Rule', de: 'Genehmigung bis zum Urteil aussetzen' },
        effects: { budget: -10, happiness: +5, cleanliness: +5 },
        outcome: {
          what: { tr: 'Şirket gecikmeden şikayetçi oldu, köy nöbeti bıraktı ve karar mahkemeden çıkana kadar hiçbir ağaç kesilmedi.', en: 'The company complained about the delay, the village stood down its watch, and no tree was cut before the ruling came.', de: 'Die Firma beklagte die Verzögerung, das Dorf beendete die Wache, und bis zum Urteil fiel kein Baum.' },
          why: { tr: "Yırca'da yürütmeyi durdurma kararı ağaçlar kesildikten yaklaşık 12 saat sonra açıklandı. Geri döndürülemez işlemi yargı süreci bitmeden yapmak, hukuki galibiyeti anlamsız kılar: sıra, kararın kendisi kadar önemlidir.", en: 'At Yırca the stay of execution arrived about twelve hours after the trees were cut. Taking an irreversible step before the courts finish makes winning the case meaningless: sequence matters as much as the ruling.', de: 'In Yırca kam der Baustopp rund zwölf Stunden nach der Fällung. Ein unumkehrbarer Schritt vor Verfahrensende entwertet den Sieg vor Gericht: Die Reihenfolge zählt so viel wie das Urteil.' }
        }
      }
    ]
  },

  // Karadeniz
  {
    id: 'samsun-flood',
    regionId: 'blacksea',
    seasons: [1, 2],
    title: { tr: 'Sel Baskını Tehlikesi', en: 'Flood Danger', de: 'Hochwassergefahr' },
    description: { tr: 'Samsun\'da yanlış şehirleşme dere yataklarını tıkadı, sel riski var.', en: 'Poor urban planning in Samsun has blocked streambeds, raising flood risk.', de: 'Fehlerhafte Stadtplanung in Samsun hat Bachbetten verstopft und erhöht die Überschwemmungsgefahr.' },
    location: { provinces: ['Samsun', 'Kastamonu'] },
    tags: { pollution: ['hazard', 'landuse'] },
    choices: [
      {
        text: { tr: 'Altyapıyı Yenile', en: 'Renovate the Infrastructure', de: 'Infrastruktur erneuern' },
        effects: { budget: -100, happiness: +10, cleanliness: +5 }
      },
      {
        text: { tr: 'Dere Yatağını Boşalt', en: 'Clear the Streambed', de: 'Bachbett räumen' },
        effects: { budget: -60, happiness: -20, cleanliness: +10 }
      }
    ]
  },

  // İç Anadolu
  {
    id: 'konya-sinkhole',
    regionId: 'anatolian',
    title: { tr: "Konya'da Obruklar", en: 'Sinkholes in Konya', de: 'Dolinen in Konya' },
    description: { tr: 'Karapınar ve Ereğli çevresinde yüzlerce obruk kayda geçti: 2022 tarihli bir çalışma Karapınar\'da 619, Ereğli\'de 130 obruk sayıyor. Sulama için çekilen yeraltı suyu düştükçe karstik boşluklar taşıyıcı desteğini yitiriyor.', en: 'Hundreds of sinkholes have been recorded around Karapınar and Ereğli: a 2022 study counts 619 in Karapınar and 130 in Ereğli. As irrigation pumping lowers the water table, karst cavities lose the support that held them up.', de: 'Rund um Karapınar und Ereğli wurden Hunderte Dolinen erfasst: Eine Studie von 2022 zählt 619 in Karapınar und 130 in Ereğli. Sinkt der Grundwasserspiegel durch Bewässerung, verlieren Karsthohlräume ihren Halt.' },
    location: { provinces: ['Konya', 'Karaman', 'Aksaray'], basin: 'Konya Kapalı Havzası' },
    tags: { pollution: ['groundwater', 'hazard', 'landuse'], mechanisms: ['rebound-effect', 'aquifer-drawdown'] },
    sources: [
      { label: 'Karapınar ve Ereğli obruk envanteri (KTÜN, 2022)', url: 'https://gcris.ktun.edu.tr/handle/20.500.13091/5670', status: 'partly-verified' },
      { label: 'Grafton ve ark., The paradox of irrigation efficiency, Science (2018)', url: 'https://doi.org/10.1126/science.aat9314', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Kaçak Kuyuları Kapat', en: 'Close the Illegal Wells', de: 'Illegale Brunnen schließen' },
        effects: { budget: -40, happiness: -30, cleanliness: +15 },
        outcome: {
          what: { tr: 'Denetim ekipleri kuyuları mühürledi; çiftçiler sert tepki gösterdi, çekim gözle görülür biçimde azaldı.', en: 'Inspectors sealed the wells, farmers reacted furiously, and extraction fell visibly.', de: 'Kontrolleure versiegelten die Brunnen, Bauern protestierten heftig, die Entnahme sank sichtbar.' },
          why: { tr: 'Obruğun nedeni toplam çekimdir. Çekim düşünce su tablasının düşüşü yavaşlar, ama kapanan her kuyu bir geçim kaynağıdır: bu yüzden en doğrudan çözüm aynı zamanda en sert olanıdır.', en: 'Total extraction is what drives the sinkholes. Less pumping slows the drawdown, but every sealed well is somebody\'s livelihood: the most direct remedy is also the harshest.', de: 'Entscheidend ist die Gesamtentnahme. Weniger Pumpen bremst das Absinken, doch jeder versiegelte Brunnen ist eine Existenzgrundlage: Die direkteste Lösung ist auch die härteste.' }
        }
      },
      {
        text: { tr: 'Damla Sulamayı Sübvanse Et', en: 'Subsidise Drip Irrigation', de: 'Tröpfchenbewässerung fördern' },
        effects: { budget: -150, happiness: +15, cleanliness: 0 },
        delayed: [
          {
            inDays: 20,
            effects: { happiness: -5, cleanliness: -12 },
            message: { tr: "Karapınar'da yeni bir obruk açıldı: sulanan alan genişlemişti.", en: 'A new sinkhole has opened at Karapınar: the irrigated area had grown.', de: 'Bei Karapınar ist eine neue Doline eingebrochen: Die bewässerte Fläche war gewachsen.' }
          }
        ],
        outcome: {
          what: { tr: 'Çiftçiler damla sulamaya geçti ve tasarruf ettikleri suyla daha geniş alan suladı; su tablası düşmeye devam etti.', en: 'Farmers switched to drip and used the water they saved to irrigate more land; the water table kept falling.', de: 'Die Bauern stellten auf Tropfbewässerung um und bewässerten mit dem gesparten Wasser mehr Fläche; der Grundwasserspiegel sank weiter.' },
          why: { tr: 'Buna sulamada geri tepme (verimlilik paradoksu) denir: tarla ölçeğinde verim artar, havza ölçeğinde toplam çekim azalmaz. Ölçüm ve kota olmadan verimlilik tek başına su tasarrufu demek değildir (Grafton vd., Science, 2018).', en: 'This is the rebound, or irrigation efficiency paradox: efficiency rises at field scale while total basin extraction does not fall. Without metering and caps, efficiency alone is not water saved (Grafton et al., Science, 2018).', de: 'Das ist der Rebound-Effekt, das Effizienzparadox: Auf dem Feld steigt die Effizienz, die Entnahme im Einzugsgebiet sinkt nicht. Ohne Zähler und Obergrenzen ist Effizienz allein kein gespartes Wasser (Grafton u.a., Science, 2018).' }
        }
      },
      {
        text: { tr: 'Damla Sulama + Sayaçlı Kota + Ürün Deseni', en: 'Drip Irrigation + Metered Quota + Crop Change', de: 'Tropfbewässerung + Zählerquote + Fruchtwechsel' },
        effects: { budget: -180, happiness: -10, cleanliness: +20 },
        outcome: {
          what: { tr: 'Her kuyuya sayaç takıldı, yıllık kota tanımlandı ve su isteyen ürünlerden kademeli çıkış desteklendi. Çiftçi memnun değildi, su tablasının düşüşü durdu.', en: 'Every well got a meter, an annual quota was set and a gradual shift away from thirsty crops was funded. Farmers were unhappy; the drawdown stopped.', de: 'Jeder Brunnen bekam einen Zähler, eine Jahresquote wurde festgelegt und der Ausstieg aus durstigen Kulturen gefördert. Die Bauern waren unzufrieden, das Absinken endete.' },
          why: { tr: 'Kota çekimi doğrudan sınırlar, damla sulama aynı kota içinde daha çok ürün almayı sağlar, ürün deseni ise talebi küçültür. Geri tepmeyi kıran, verimliliğin kendisi değil, verimliliğin üstüne konan tavandır.', en: 'A quota caps extraction directly, drip gets more crop out of the same quota, and the crop shift shrinks demand. What breaks the rebound is not efficiency but the ceiling placed on top of it.', de: 'Die Quote begrenzt die Entnahme direkt, Tropfbewässerung holt mehr Ertrag aus derselben Quote, der Fruchtwechsel senkt den Bedarf. Den Rebound bricht nicht die Effizienz, sondern die Obergrenze darüber.' }
        }
      }
    ]
  },

  // Akdeniz
  {
    id: 'mersin-port',
    regionId: 'mediterranean',
    title: { tr: 'Liman Sızıntısı', en: 'Port Spill', de: 'Hafenverschmutzung' },
    description: { tr: 'Mersin Limanı yakınlarında bir yük gemisinden kimyasal sızıntı saptandı.', en: 'A chemical spill from a cargo ship has been detected near Mersin Port.', de: 'In der Nähe des Hafens von Mersin wurde ein Chemikalienleck eines Frachtschiffs festgestellt.' },
    location: { provinces: ['Mersin'] },
    tags: { pollution: ['marine', 'water'] },
    choices: [
      {
        text: { tr: 'Hızlı Müdahale Et', en: 'Respond Quickly', de: 'Schnell eingreifen' },
        effects: { budget: -90, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'Karantina Uygula', en: 'Impose a Quarantine', de: 'Quarantäne verhängen' },
        effects: { budget: -40, happiness: -10, cleanliness: +5 }
      }
    ]
  },

  // Doğu Anadolu
  {
    id: 'malatya-apricot',
    regionId: 'eastern',
    seasons: [0],
    title: { tr: 'Kayısıda Don Vurdu', en: 'Frost Hits the Apricots', de: 'Frost trifft die Aprikosenernte' },
    description: { tr: 'İklim değişikliği Malatya\'da zamansız don olaylarına ve mahsul kaybına yol açıyor.', en: 'Climate change is causing untimely frosts and crop losses in Malatya.', de: 'Der Klimawandel verursacht in Malatya unzeitigen Frost und Ernteausfälle.' },
    location: { provinces: ['Malatya'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Çiftçiye Destek Paketi', en: 'Provide a Farmer Support Package', de: 'Hilfspaket für Landwirte bereitstellen' },
        effects: { budget: -70, happiness: +20, cleanliness: 0 }
      },
      {
        text: { tr: 'Seralaşmayı Teşvik Et', en: 'Encourage Greenhouse Farming', de: 'Gewächshausanbau fördern' },
        effects: { budget: -100, happiness: +10, cleanliness: +5 }
      }
    ]
  },

  // Güneydoğu Anadolu
  {
    id: 'mardin-quarry',
    regionId: 'southeastern',
    title: { tr: 'Taş Ocakları Tartışması', en: 'Stone Quarry Controversy', de: 'Streit um die Steinbrüche' },
    description: { tr: 'Mardin\'in tarihi dokusuna yakın taş ocakları toz ve gürültü kirliliği yaratıyor.', en: 'Stone quarries near Mardin’s historic quarter are creating dust and noise pollution.', de: 'Steinbrüche nahe Mardins historischem Altstadtviertel verursachen Staub- und Lärmbelastung.' },
    location: { provinces: ['Mardin'] },
    tags: { pollution: ['air', 'noise', 'heritage'] },
    choices: [
      {
        text: { tr: 'Ocakları Kapat', en: 'Close the Quarries', de: 'Steinbrüche schließen' },
        effects: { budget: -60, happiness: +15, cleanliness: +10 }
      },
      {
        text: { tr: 'Sıkı Denetim Uygula', en: 'Enforce Strict Oversight', de: 'Strenge Kontrollen einführen' },
        effects: { budget: -20, happiness: +5, cleanliness: +5 }
      }
    ]
  },

  // --- NORTH GERMANY (NORD) ---
  {
    id: 'nord-offshore-wind',
    regionId: 'nord',
    title: { tr: 'Açık Deniz Rüzgar Çiftliği Genişlemesi', en: 'Offshore Wind Farm Expansion', de: 'Ausbau des Offshore-Windparks' },
    description: { tr: 'Kuzey Denizi\'nde planlanan yeni rüzgar türbinleri balıkçı filolarını endişelendiriyor.', en: 'New wind turbines planned for the North Sea are worrying local fishing fleets.', de: 'Neue Windturbinen, die für die Nordsee geplant sind, beunruhigen die örtlichen Fischereiflotten.' },
    location: { provinces: ['Schleswig-Holstein', 'Niedersachsen'] },
    tags: { pollution: ['energy', 'marine'] },
    choices: [
      {
        text: { tr: 'Genişlemeyi Onayla', en: 'Approve the Expansion', de: 'Ausbau genehmigen' },
        effects: { budget: +90, happiness: -10, cleanliness: +20 }
      },
      {
        text: { tr: 'Türbin Bölgelerini Sınırla', en: 'Limit the Turbine Zones', de: 'Turbinenzonen begrenzen' },
        effects: { budget: +30, happiness: +10, cleanliness: +10 }
      }
    ]
  },
  {
    id: 'nord-storm-surge',
    regionId: 'nord',
    seasons: [2, 3],
    title: { tr: 'Fırtına Kabarması Tehdidi', en: 'Storm Surge Threat', de: 'Sturmflutgefahr' },
    description: { tr: 'Yükselen deniz seviyesi Kuzey Denizi kıyısındaki setleri zorluyor.', en: 'Rising sea levels are pushing North Sea dikes to their limit.', de: 'Der steigende Meeresspiegel bringt die Deiche an der Nordseeküste an ihre Grenzen.' },
    location: { provinces: ['Schleswig-Holstein', 'Niedersachsen', 'Hamburg'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Setleri Güçlendir', en: 'Reinforce the Dikes', de: 'Deiche verstärken' },
        effects: { budget: -140, happiness: +20 }
      },
      {
        text: { tr: 'Riskli Evleri Taşı', en: 'Relocate At-Risk Homes', de: 'Gefährdete Häuser umsiedeln' },
        effects: { budget: -60, happiness: -15, cleanliness: +5 }
      }
    ]
  },
  {
    id: 'nord-port-emissions',
    regionId: 'nord',
    title: { tr: 'Liman Gemi Emisyonları', en: 'Port Shipping Emissions', de: 'Schiffsemissionen im Hafen' },
    description: { tr: 'Limanda bekleyen konteyner gemileri ağır yakıt yakarak çevre mahalleleri dumana boğuyor.', en: 'Container ships idling in port burn heavy fuel oil, choking nearby neighborhoods in smog.', de: 'Im Hafen wartende Containerschiffe verbrennen Schweröl und hüllen die umliegenden Stadtteile in Smog.' },
    location: { provinces: ['Hamburg', 'Bremen'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Karadan Elektrik Bağlantısını Zorunlu Kıl', en: 'Mandate Shore Power', de: 'Landstrom vorschreiben' },
        effects: { budget: -90, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Denetimi Gemi Şirketlerine Bırak', en: 'Leave It to the Shipping Lines', de: 'Reedereien selbst entscheiden lassen' },
        effects: { budget: +40, happiness: -10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'nord-wadden-sea',
    regionId: 'nord',
    title: { tr: 'Vatt Denizi\'nde Marina Planı', en: 'A Marina in the Wadden Sea', de: 'Eine Marina im Wattenmeer' },
    description: { tr: 'Korunan Vatt Denizi sulak alanının içine yeni bir turist marinası öneriliyor.', en: 'A new tourist marina is proposed inside the protected Wadden Sea wetland.', de: 'Im geschützten Wattenmeer soll eine neue Touristenmarina entstehen.' },
    location: { provinces: ['Schleswig-Holstein', 'Niedersachsen'] },
    tags: { pollution: ['biodiversity', 'marine'] },
    choices: [
      {
        text: { tr: 'Marinayı Reddet', en: 'Reject the Marina', de: 'Marina ablehnen' },
        effects: { budget: -20, happiness: -5, cleanliness: +20 }
      },
      {
        text: { tr: 'Küçültülmüş Marinayı Onayla', en: 'Approve a Scaled-Down Marina', de: 'Kleinere Marina genehmigen' },
        dirty: false, // allowed only under strict terms
        effects: { budget: +60, happiness: +10, cleanliness: -10 }
      }
    ]
  },

  // --- RUHR AREA (RUHRGEBIET) ---
  {
    id: 'ruhr-river-cleanup',
    regionId: 'ruhrgebiet',
    title: { tr: 'Emscher Nehri Islahı', en: 'Emscher River Restoration', de: 'Renaturierung der Emscher' },
    description: { tr: 'On yıllarca akan sanayi atığı Emscher\'i açık bir lağıma çevirdi; şimdi ıslah projesi masada.', en: 'Decades of industrial sewage turned the Emscher into an open drain; a restoration project is now on the table.', de: 'Jahrzehntelange Industrieabwässer verwandelten die Emscher in einen offenen Kanal; nun steht ein Renaturierungsprojekt zur Debatte.' },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Tam Islahı Finanse Et', en: 'Fund the Full Restoration', de: 'Vollständige Renaturierung finanzieren' },
        effects: { budget: -160, happiness: +15, cleanliness: +25 }
      },
      {
        text: { tr: 'Sadece En Kötü Kesimleri Onar', en: 'Patch Only the Worst Sections', de: 'Nur die schlimmsten Abschnitte ausbessern' },
        effects: { budget: -50, happiness: +5, cleanliness: +8 }
      }
    ]
  },
  {
    id: 'ruhr-coal-closure',
    regionId: 'ruhrgebiet',
    title: { tr: 'Kömür Santralinin Kapatılması', en: 'Closing the Coal Plant', de: 'Stilllegung des Kohlekraftwerks' },
    description: { tr: 'Bölgedeki eski bir kömür santrali hem yaşlanıyor hem kirletiyor, ama aynı zamanda büyük bir işveren.', en: 'One of the region\'s old coal plants is aging and polluting, but it\'s also a major employer.', de: 'Eines der alten Kohlekraftwerke der Region altert und verschmutzt, ist aber auch ein bedeutender Arbeitgeber.' },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['energy', 'air'] },
    choices: [
      {
        text: { tr: 'Kapat ve İşçileri Yeniden Eğit', en: 'Shut It Down, Retrain Workers', de: 'Schließen und Arbeiter umschulen' },
        effects: { budget: -120, happiness: -10, cleanliness: +25 }
      },
      {
        text: { tr: 'Birkaç Yıl Daha Çalıştır', en: 'Keep It Running a Few More Years', de: 'Noch ein paar Jahre weiterlaufen lassen' },
        effects: { budget: +70, happiness: +10, cleanliness: -20 }
      }
    ]
  },
  {
    id: 'ruhr-brownfield',
    regionId: 'ruhrgebiet',
    title: { tr: 'Terk Edilmiş Çelik Fabrikası', en: 'The Abandoned Steelworks', de: 'Das stillgelegte Stahlwerk' },
    description: { tr: 'Şehir merkezinde kirlenmiş, harap bir çelik fabrikası duruyor — yeniden mi geliştirilsin, miras olarak mı korunsun?', en: 'A contaminated, derelict steelworks sits in the middle of town — redevelop it, or preserve it as heritage?', de: 'Mitten in der Stadt steht ein verseuchtes, verlassenes Stahlwerk — neu entwickeln oder als Denkmal erhalten?' },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['soil', 'heritage'] },
    choices: [
      {
        text: { tr: 'Arındır ve Yeniden Geliştir', en: 'Decontaminate and Redevelop', de: 'Sanieren und neu entwickeln' },
        effects: { budget: -110, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Sanayi Mirası Olarak Koru', en: 'Preserve It as Industrial Heritage', de: 'Als Industriedenkmal erhalten' },
        effects: { budget: -20, happiness: +5, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'ruhr-smog-alert',
    regionId: 'ruhrgebiet',
    seasons: [3],
    title: { tr: 'Kış Dumanı Alarmı', en: 'Winter Smog Alert', de: 'Winter-Smogalarm' },
    description: { tr: 'Ruhr vadisi üzerinde sıkışan durgun kış havası kirliliği alarm seviyesine taşıdı.', en: 'Stagnant winter air trapped over the Ruhr valley has pushed pollution to alarming levels.', de: 'Stehende Winterluft über dem Ruhrtal hat die Verschmutzung auf alarmierende Werte getrieben.' },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Geçici Trafik Kısıtlaması Getir', en: 'Impose Temporary Driving Restrictions', de: 'Vorübergehende Fahrverbote verhängen' },
        effects: { budget: -30, happiness: -15, cleanliness: +20 }
      },
      {
        text: { tr: 'Sadece Halk Sağlığı Uyarısı Yap', en: 'Issue a Public Health Warning Only', de: 'Nur eine Gesundheitswarnung ausgeben' },
        effects: { happiness: -5, cleanliness: -5 }
      }
    ]
  },

  // --- RHINE-MAIN (RHEIN-MAIN) ---
  {
    id: 'rheinmain-airport',
    regionId: 'rheinmain',
    title: { tr: 'Havalimanı Pisti Genişletmesi', en: 'Airport Runway Expansion', de: 'Ausbau der Flughafen-Startbahn' },
    description: { tr: 'Frankfurt Havalimanı\'na yeni bir pist lojistik ekonomisini güçlendirir ama çevre kasabaları gürültüye boğar.', en: 'A new runway at Frankfurt Airport would boost the logistics economy but blankets nearby towns in noise.', de: 'Eine neue Startbahn am Frankfurter Flughafen würde die Logistikwirtschaft stärken, aber die umliegenden Orte in Lärm hüllen.' },
    location: { provinces: ['Hessen'] },
    tags: { pollution: ['noise', 'air'] },
    choices: [
      {
        text: { tr: 'Genişletmeyi Onayla', en: 'Approve the Expansion', de: 'Ausbau genehmigen' },
        effects: { budget: +140, happiness: -20, cleanliness: -10 }
      },
      {
        text: { tr: 'Reddet, Sakinleri Koru', en: 'Reject It, Protect Residents', de: 'Ablehnen, Anwohner schützen' },
        effects: { budget: -30, happiness: +15, cleanliness: +5 }
      }
    ]
  },
  {
    id: 'rheinmain-rhine-spill',
    regionId: 'rheinmain',
    title: { tr: 'Ren Nehri\'nde Kimyasal Sızıntı', en: 'Chemical Spill in the Rhine', de: 'Chemieunfall im Rhein' },
    description: { tr: 'Bir kimya fabrikasındaki sızıntı Ren Nehri\'ni kirletti, aşağı yöndeki içme suyu kaynaklarını tehdit ediyor.', en: 'A chemical plant leak has tainted the Rhine, threatening drinking water intakes downstream.', de: 'Ein Leck in einer Chemiefabrik hat den Rhein verunreinigt und bedroht die Trinkwasserentnahme flussabwärts.' },
    location: { provinces: ['Rheinland-Pfalz', 'Hessen'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Acil Kapatma ve Temizlik', en: 'Emergency Shutdown and Cleanup', de: 'Notabschaltung und Reinigung' },
        effects: { budget: -130, happiness: +10, cleanliness: +20 }
      },
      {
        text: { tr: 'Seyreltip Sessizce İzle', en: 'Dilute and Monitor Quietly', de: 'Verdünnen und still überwachen' },
        effects: { budget: -20, happiness: -15, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'rheinmain-banking-energy',
    regionId: 'rheinmain',
    title: { tr: 'Bankacılık Kulelerinin Enerji Açlığı', en: 'The Banking Towers\' Energy Hunger', de: 'Der Energiehunger der Bankentürme' },
    description: { tr: 'Frankfurt\'un gökdelen bankaları ve veri merkezleri gece gündüz devasa miktarda enerji çekiyor.', en: 'Frankfurt\'s skyscraper banks and data centers draw enormous power around the clock.', de: 'Frankfurts Bankentürme und Rechenzentren verbrauchen rund um die Uhr enorme Mengen an Strom.' },
    location: { provinces: ['Hessen'] },
    tags: { pollution: ['energy'] },
    choices: [
      {
        text: { tr: 'Kulelere Yeşil Enerji Zorunluluğu Getir', en: 'Mandate Green Energy for the Towers', de: 'Grünen Strom für die Türme vorschreiben' },
        effects: { budget: -70, cleanliness: +15 }
      },
      {
        text: { tr: 'Piyasaya Bırak', en: 'Leave It to the Market', de: 'Dem Markt überlassen' },
        effects: { budget: +50, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'rheinmain-traffic',
    regionId: 'rheinmain',
    title: { tr: 'Frankfurt Çevresinde Trafik Tıkanıklığı', en: 'Gridlock Around Frankfurt', de: 'Stau rund um Frankfurt' },
    description: { tr: 'Otoyol çevre yolundaki işe gidiş-geliş trafiği artık günlük bir tıkanıklığa ve büyüyen bir emisyon kaynağına dönüştü.', en: 'Commuter traffic on the ring autobahn has become a daily gridlock and a growing source of emissions.', de: 'Der Pendlerverkehr auf dem Autobahnring ist zu einem täglichen Stau und einer wachsenden Emissionsquelle geworden.' },
    location: { provinces: ['Hessen'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Banliyö Trenine Yatırım Yap', en: 'Invest in Commuter Rail', de: 'In den Pendlerzug investieren' },
        effects: { budget: -100, happiness: +15, cleanliness: +10 }
      },
      {
        text: { tr: 'Otoyolu Genişlet', en: 'Widen the Autobahn Instead', de: 'Stattdessen die Autobahn verbreitern' },
        effects: { budget: -40, happiness: +5, cleanliness: -15 }
      }
    ]
  },

  // --- BAVARIA (BAYERN) ---
  {
    id: 'bayern-glacier',
    regionId: 'bayern',
    seasons: [3],
    title: { tr: 'Alp Buzulları Eriyor', en: 'The Alpine Glaciers Are Melting', de: 'Die Alpengletscher schmelzen' },
    description: { tr: 'Küçülen bir buzul, bir kayak merkezini daha fazla yapay kar üretmeye zorluyor ve bu da dağ derelerini kurutuyor.', en: 'A shrinking glacier is forcing a ski resort to make more artificial snow, draining mountain streams.', de: 'Ein schrumpfender Gletscher zwingt ein Skigebiet zu mehr Kunstschnee, was die Bergbäche austrocknet.' },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['water', 'hazard'] },
    choices: [
      {
        text: { tr: 'Kar Yapımını Sınırla', en: 'Limit the Snowmaking', de: 'Beschneiung begrenzen' },
        effects: { budget: -40, happiness: -10, cleanliness: +15 }
      },
      {
        text: { tr: 'Tesisin Su Çekmeye Devam Etmesine İzin Ver', en: 'Let the Resort Keep Pumping Water', de: 'Skigebiet weiter Wasser pumpen lassen' },
        effects: { budget: +60, happiness: +10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'bayern-oktoberfest-waste',
    regionId: 'bayern',
    seasons: [2],
    title: { tr: 'Oktoberfest Çöp Krizi', en: 'Oktoberfest Waste Crisis', de: 'Müllkrise beim Oktoberfest' },
    description: { tr: 'Milyonlarca festival ziyaretçisi her yıl Theresienwiese\'yi çöpe boğuyor.', en: 'Millions of festival visitors bury the Theresienwiese in waste every year.', de: 'Millionen Festivalbesucher hinterlassen jedes Jahr Müllberge auf der Theresienwiese.' },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['waste'] },
    choices: [
      {
        text: { tr: 'Düzgün Bir Temizlik Ekibi Finanse Et', en: 'Fund a Proper Cleanup Crew', de: 'Ein richtiges Reinigungsteam finanzieren' },
        effects: { budget: -50, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Çöpü Satıcılara Bırak', en: 'Let Vendors Handle Their Own Trash', de: 'Müll den Standbetreibern überlassen' },
        effects: { budget: +20, happiness: +5, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'bayern-dairy-farmland',
    regionId: 'bayern',
    title: { tr: 'Alp Çayırlarında Süt Sığırcılığı', en: 'Dairy Farming in the Alpine Meadows', de: 'Milchviehhaltung auf den Almwiesen' },
    description: { tr: 'Yoğun süt sığırcılığından sızan atıklar, kartpostallık çayırları besleyen dağ derelerine karışıyor.', en: 'Runoff from intensive dairy farming is seeping into the mountain streams that feed the postcard-perfect meadows.', de: 'Abwässer aus der intensiven Milchviehhaltung sickern in die Bergbäche, die die malerischen Almwiesen speisen.' },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Düşük Atıklı Tarımı Teşvik Et', en: 'Subsidize Low-Runoff Farming', de: 'Umweltschonende Landwirtschaft fördern' },
        effects: { budget: -80, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'Çiftçilerin Eskisi Gibi Devam Etmesine İzin Ver', en: 'Let Farmers Continue As Is', de: 'Landwirte wie gewohnt weitermachen lassen' },
        effects: { budget: +20, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'bayern-hydropower',
    regionId: 'bayern',
    title: { tr: 'Vadide Küçük Hidroelektrik Barajı', en: 'A Small Hydro Dam in the Valley', de: 'Ein kleines Wasserkraftwerk im Tal' },
    description: { tr: 'Önerilen mini hidroelektrik baraj bir köyü elektriklendirir ama turistlerin balık tuttuğu bir alabalık deresini bozar.', en: 'A proposed micro-hydro dam would power a village but disrupt a trout stream that draws anglers.', de: 'Ein geplantes Mini-Wasserkraftwerk würde ein Dorf mit Strom versorgen, aber einen bei Anglern beliebten Forellenbach stören.' },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['energy', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Barajı İnşa Et', en: 'Build the Dam', de: 'Wasserkraftwerk bauen' },
        effects: { budget: +40, happiness: -5, cleanliness: +10 }
      },
      {
        text: { tr: 'Dereyi Koru', en: 'Protect the Stream Instead', de: 'Stattdessen den Bach schützen' },
        effects: { budget: -30, happiness: +10, cleanliness: +5 }
      }
    ]
  },

  // --- BADEN-WÜRTTEMBERG ---
  {
    id: 'bw-auto-emissions',
    regionId: 'badenwuerttemberg',
    title: { tr: 'Otomotiv Emisyon Skandalı', en: 'The Auto Emissions Scandal', de: 'Der Abgasskandal' },
    description: { tr: 'Yerel bir otomobil üreticisinin emisyon testlerini atlattığı ortaya çıktı, sektörün eski dizel skandalını anımsatıyor.', en: 'A local automaker is caught skirting emissions tests, echoing the industry\'s old diesel scandal.', de: 'Ein örtlicher Autohersteller wird beim Umgehen von Abgastests erwischt — eine Erinnerung an den alten Dieselskandal der Branche.' },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Ağır Para Cezası Kes ve Geri Çağırmayı Zorla', en: 'Fine It Heavily, Force a Recall', de: 'Hohe Strafe verhängen und Rückruf erzwingen' },
        effects: { budget: +60, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'Sessizce Uzlaş', en: 'Negotiate a Quiet Settlement', de: 'Einen stillen Vergleich aushandeln' },
        effects: { budget: +100, happiness: -15, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'bw-black-forest',
    regionId: 'badenwuerttemberg',
    title: { tr: 'Karaorman\'da Kesim Tartışması', en: 'Logging Dispute in the Black Forest', de: 'Streit um die Abholzung im Schwarzwald' },
    description: { tr: 'Bir kereste şirketi Karaorman\'da genişletilmiş kesim hakları istiyor.', en: 'A timber company wants expanded logging rights in the Black Forest.', de: 'Ein Holzunternehmen fordert erweiterte Abholzungsrechte im Schwarzwald.' },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['biodiversity'] },
    choices: [
      {
        text: { tr: 'Yaşlı Ormanı Koru', en: 'Protect the Old-Growth Forest', de: 'Alten Baumbestand schützen' },
        effects: { budget: -30, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Sınırlı Kesime İzin Ver', en: 'Approve Limited Logging', de: 'Begrenzte Abholzung genehmigen' },
        effects: { budget: +70, happiness: -10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'bw-stuttgart-smog',
    regionId: 'badenwuerttemberg',
    title: { tr: 'Stuttgart Çanağında Hava Kirliliği', en: 'Air Pollution in the Stuttgart Basin', de: 'Luftverschmutzung im Stuttgarter Kessel' },
    description: { tr: 'Stuttgart\'ın vadi coğrafyası egzoz gazlarını hapsediyor ve şehir hava kalitesi sınırlarını defalarca aştı.', en: 'Stuttgart\'s basin-shaped valley traps exhaust fumes, and the city has repeatedly broken air-quality limits.', de: 'Der Kessel von Stuttgart hält die Abgase gefangen, und die Stadt hat wiederholt die Luftqualitätsgrenzwerte überschritten.' },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Düşük Emisyon Bölgesi Getir', en: 'Introduce a Low-Emission Zone', de: 'Umweltzone einführen' },
        effects: { budget: -50, happiness: -10, cleanliness: +20 }
      },
      {
        text: { tr: 'Harekete Geçmeyi Bir Yıl Ertele', en: 'Delay Action Another Year', de: 'Maßnahmen um ein Jahr verschieben' },
        effects: { budget: +10, happiness: +5, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'bw-ev-transition',
    regionId: 'badenwuerttemberg',
    title: { tr: 'Elektrikli Araca Geçişin Bedeli', en: 'The Cost of the EV Transition', de: 'Der Preis der E-Auto-Wende' },
    description: { tr: 'İçten yanmalı motor parçaları üzerine kurulu küçük kasabalar, sektör elektrikli araca geçtikçe toplu işten çıkarmalarla karşı karşıya.', en: 'Small towns built around combustion-engine parts suppliers face mass layoffs as the industry electrifies.', de: 'Kleinstädte, die auf Zulieferern für Verbrennungsmotoren aufgebaut sind, drohen Massenentlassungen, während die Branche auf Elektroautos umstellt.' },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['energy'] },
    choices: [
      {
        text: { tr: 'Yeniden Eğitim Programlarını Finanse Et', en: 'Fund Retraining Programs', de: 'Umschulungsprogramme finanzieren' },
        effects: { budget: -120, happiness: +15, cleanliness: +5 }
      },
      {
        text: { tr: 'Piyasanın Halletmesine İzin Ver', en: 'Let the Market Sort It Out', de: 'Den Markt entscheiden lassen' },
        effects: { budget: +30, happiness: -20 }
      }
    ]
  },

  // --- EASTERN GERMANY (OST) ---
  {
    id: 'ost-lignite-mine',
    regionId: 'ost',
    title: { tr: 'Linyit Madeninin Kapatılması', en: 'Phasing Out the Lignite Mine', de: 'Ausstieg aus dem Braunkohletagebau' },
    description: { tr: 'Bölgenin devasa linyit madeni büyük bir işveren ama daha büyük bir kirletici; kapatma süreci işliyor.', en: 'The region\'s giant lignite mine is a major employer but an even bigger polluter, and the phase-out clock is ticking.', de: 'Der riesige Braunkohletagebau der Region ist ein bedeutender Arbeitgeber, aber ein noch größerer Umweltverschmutzer — die Ausstiegsuhr tickt.' },
    location: { provinces: ['Brandenburg', 'Sachsen'] },
    tags: { pollution: ['energy', 'landuse'] },
    choices: [
      {
        text: { tr: 'Kapatmayı Hızlandır', en: 'Accelerate the Phase-Out', de: 'Ausstieg beschleunigen' },
        effects: { budget: -100, happiness: -20, cleanliness: +25 }
      },
      {
        text: { tr: 'İşleri Korumak İçin Ertele', en: 'Delay It to Protect Jobs', de: 'Verzögern, um Arbeitsplätze zu schützen' },
        effects: { budget: +80, happiness: +10, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'ost-population-decline',
    regionId: 'ost',
    title: { tr: 'Gençlerin Göçü', en: 'The Exodus of the Young', de: 'Die Abwanderung der Jungen' },
    description: { tr: 'Gençler batıdaki şehirlere göç etmeye devam ediyor, geriye yaşlanan bir nüfus ve daralan bir bütçe kalıyor.', en: 'Young people keep leaving for western cities, leaving behind an aging population and a shrinking budget.', de: 'Junge Menschen ziehen weiterhin in westliche Städte, zurück bleiben eine alternde Bevölkerung und ein schrumpfendes Budget.' },
    location: { provinces: ['Sachsen', 'Sachsen-Anhalt', 'Thüringen'] },
    tags: { pollution: ['landuse'] },
    choices: [
      {
        text: { tr: 'Yerel İş ve Konuta Yatırım Yap', en: 'Invest in Local Jobs and Housing', de: 'In lokale Jobs und Wohnraum investieren' },
        effects: { budget: -90, happiness: +15 }
      },
      {
        text: { tr: 'Düşüşü Kabul Et, Hizmetleri Kıs', en: 'Accept the Decline, Cut Services', de: 'Rückgang akzeptieren, Leistungen kürzen' },
        effects: { budget: +40, happiness: -20 }
      }
    ]
  },
  {
    id: 'ost-solar-farm-land',
    regionId: 'ost',
    title: { tr: 'Eski Maden Arazisine Güneş Çiftliği', en: 'A Solar Farm on Former Mine Land', de: 'Solarpark auf ehemaligem Bergbaugelände' },
    description: { tr: 'Islah edilmiş bir açık maden sahası dev bir güneş çiftliğine ev sahipliği yapabilir — ya da sulak alana dönüştürülebilir.', en: 'A reclaimed strip-mine site could host a huge solar farm — or be restored to wetland habitat instead.', de: 'Eine rekultivierte Tagebaufläche könnte einen riesigen Solarpark beherbergen — oder stattdessen zu einem Feuchtgebiet renaturiert werden.' },
    location: { provinces: ['Brandenburg', 'Sachsen'] },
    tags: { pollution: ['energy', 'landuse'] },
    choices: [
      {
        text: { tr: 'Güneş Çiftliğini Kur', en: 'Build the Solar Farm', de: 'Solarpark bauen' },
        effects: { budget: +50, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'Sulak Alana Dönüştür', en: 'Restore It to Wetland', de: 'Zu Feuchtgebiet renaturieren' },
        effects: { budget: -60, happiness: +10, cleanliness: +20 }
      }
    ]
  },
  {
    id: 'ost-heating-subsidy',
    regionId: 'ost',
    seasons: [3],
    title: { tr: 'Isınma Yardımı Krizi', en: 'The Heating Subsidy Crisis', de: 'Die Heizkostenkrise' },
    description: { tr: 'Eski kömürlü bölgesel ısıtma şebekesinin gaza dönüştürülmesi düşük gelirli hanelerin faturalarını fırlattı.', en: 'Converting the old coal-fired district heating network to gas has spiked bills for low-income households.', de: 'Die Umstellung des alten kohlebefeuerten Fernwärmenetzes auf Gas hat die Rechnungen einkommensschwacher Haushalte in die Höhe getrieben.' },
    location: { provinces: ['Sachsen', 'Brandenburg', 'Berlin'] },
    tags: { pollution: ['energy'] },
    choices: [
      {
        text: { tr: 'Hane Halkının Isınma Faturalarını Sübvanse Et', en: 'Subsidize Households\' Heating Bills', de: 'Heizkosten der Haushalte subventionieren' },
        effects: { budget: -110, happiness: +20 }
      },
      {
        text: { tr: 'Fiyatları Olduğu Gibi Bırak', en: 'Let Prices Stand', de: 'Preise unverändert lassen' },
        effects: { budget: +20, happiness: -25 }
      }
    ]
  },

  // --- SCOTLAND ---
  {
    id: 'scotland-highland-wind',
    regionId: 'scotland',
    title: { tr: 'Yayla Rüzgar Çiftliği Tartışması', en: 'Highland Wind Farm Dispute', de: 'Streit um den Windpark im Hochland' },
    description: { tr: 'Manzaralı bir vadi için önerilen rüzgar çiftliği temiz enerji üretir ama turistlerin geldiği manzarayı değiştirir.', en: 'A wind farm proposed for a scenic glen would generate clean power but change the view tourists come for.', de: 'Ein für ein malerisches Tal geplanter Windpark würde sauberen Strom erzeugen, aber die Aussicht verändern, wegen der Touristen kommen.' },
    location: { provinces: ['Highland'] },
    tags: { pollution: ['energy', 'landuse'] },
    choices: [
      {
        text: { tr: 'Rüzgar Çiftliğini Onayla', en: 'Approve the Wind Farm', de: 'Windpark genehmigen' },
        effects: { budget: +90, happiness: -10, cleanliness: +20 }
      },
      {
        text: { tr: 'Manzaralı Vadiyi Koru', en: 'Protect the Scenic Glen', de: 'Malerisches Tal schützen' },
        effects: { budget: -30, happiness: +10, cleanliness: +5 }
      }
    ]
  },
  {
    id: 'scotland-salmon-farming',
    regionId: 'scotland',
    title: { tr: 'Somon Çiftliği Kirliliği', en: 'Salmon Farm Pollution', de: 'Verschmutzung durch Lachsfarmen' },
    description: { tr: 'Kıyı somon çiftliklerindeki bit ilaçları ve atıklar yabani balık stoklarına zarar veriyor.', en: 'Sea-lice treatments and waste from coastal salmon farms are damaging wild fish stocks.', de: 'Läusebehandlungen und Abfälle aus küstennahen Lachsfarmen schädigen die Wildfischbestände.' },
    location: { provinces: ['Highland', 'Argyll and Bute'] },
    tags: { pollution: ['marine'] },
    choices: [
      {
        text: { tr: 'Çiftlik Düzenlemelerini Sıkılaştır', en: 'Tighten Farm Regulations', de: 'Vorschriften für Farmen verschärfen' },
        effects: { budget: -40, happiness: -10, cleanliness: +20 }
      },
      {
        text: { tr: 'Sektörün Kendi Kendini Denetlemesine İzin Ver', en: 'Let the Industry Self-Regulate', de: 'Branche sich selbst regulieren lassen' },
        effects: { budget: +60, happiness: +5, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'scotland-ferry-lifeline',
    regionId: 'scotland',
    title: { tr: 'Ada Feribot Hattı Krizi', en: 'The Island Ferry Lifeline', de: 'Die Fährverbindung zur Insel' },
    description: { tr: 'Eskiyen bir feribot, uzak bir ada topluluğunun tek yaşam hattı ve sürekli arızalanıyor.', en: 'An aging ferry is the only lifeline for a remote island community, and it keeps breaking down.', de: 'Eine alternde Fähre ist die einzige Lebensader einer abgelegenen Inselgemeinde und fällt ständig aus.' },
    location: { provinces: ['Eilean Siar', 'Argyll and Bute'] },
    tags: { pollution: ['marine'] },
    choices: [
      {
        text: { tr: 'Yeni Bir Feribot Finanse Et', en: 'Fund a New Ferry', de: 'Eine neue Fähre finanzieren' },
        effects: { budget: -150, happiness: +20 }
      },
      {
        text: { tr: 'Eskisini Yine Onar', en: 'Patch the Old One Up Again', de: 'Die alte wieder reparieren' },
        effects: { budget: -30, happiness: -10 }
      }
    ]
  },
  {
    id: 'scotland-rewilding',
    regionId: 'scotland',
    title: { tr: 'Yaylanın Yeniden Vahşileştirilmesi', en: 'Rewilding the Highlands', de: 'Wiederverwilderung des Hochlands' },
    description: { tr: 'Doğa koruma savunucuları, şu anda koyunların otladığı çıplak tepelere yerli ormanın geri getirilmesini istiyor.', en: 'Conservationists want to reintroduce native forest to bare hillsides currently grazed by sheep.', de: 'Naturschützer wollen einheimischen Wald auf kahle Hänge zurückbringen, die derzeit von Schafen beweidet werden.' },
    location: { provinces: ['Highland'] },
    tags: { pollution: ['biodiversity', 'landuse'] },
    choices: [
      {
        text: { tr: 'Yeniden Vahşileştirme Projesini Destekle', en: 'Back the Rewilding Project', de: 'Wiederverwilderungsprojekt unterstützen' },
        effects: { budget: -50, happiness: -5, cleanliness: +20 }
      },
      {
        text: { tr: 'Koyun Çiftçiliğinin Geçimini Koru', en: 'Protect Sheep Farming Livelihoods', de: 'Lebensgrundlage der Schafzüchter schützen' },
        effects: { budget: +30, happiness: +10, cleanliness: -5 }
      }
    ]
  },

  // --- NORTHERN ENGLAND ---
  {
    id: 'ne-shipyard-legacy',
    regionId: 'northern-england',
    title: { tr: 'Tersane Mirası Kirliliği', en: 'The Shipyard\'s Toxic Legacy', de: 'Das toxische Erbe der Werft' },
    description: { tr: 'Kapanmış bir Tyneside tersanesi, nehir kıyısı topraklarında on yıllarca süren ağır metal kirliliği bıraktı.', en: 'A closed Tyneside shipyard has left decades of heavy-metal contamination in the riverbank soil.', de: 'Eine geschlossene Werft am Tyne hat jahrzehntelange Schwermetallbelastung im Uferboden hinterlassen.' },
    location: { provinces: ['North Tyneside', 'South Tyneside', 'Newcastle upon Tyne'] },
    tags: { pollution: ['soil'] },
    choices: [
      {
        text: { tr: 'Tam Bir Arındırmayı Finanse Et', en: 'Fund a Full Decontamination', de: 'Vollständige Sanierung finanzieren' },
        effects: { budget: -140, happiness: +10, cleanliness: +25 }
      },
      {
        text: { tr: 'Çevresini Çevir ve Bırak', en: 'Fence It Off and Leave It', de: 'Absperren und liegen lassen' },
        effects: { budget: -10, happiness: -10, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'ne-steel-town',
    regionId: 'northern-england',
    title: { tr: 'Çelik Fabrikasının Kapanma Tehdidi', en: 'The Steelworks Closure Threat', de: 'Die drohende Stahlwerksschließung' },
    description: { tr: 'Zorlanan bir çelik fabrikası kapanma tehdidiyle karşı karşıya ve etrafında kurulu kasabayı çökertebilir.', en: 'A struggling steel plant threatens to close, gutting the town built around it.', de: 'Ein angeschlagenes Stahlwerk droht zu schließen und würde die um es herum gewachsene Stadt ins Mark treffen.' },
    location: { provinces: ['Redcar and Cleveland', 'Middlesbrough'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Açık Kalması İçin Sübvanse Et', en: 'Subsidize It to Keep It Open', de: 'Subventionieren, um es offen zu halten' },
        effects: { budget: -130, happiness: +20, cleanliness: -15 }
      },
      {
        text: { tr: 'Kapanmasına İzin Ver, İşçileri Eğit', en: 'Let It Close, Retrain Workers', de: 'Schließen lassen, Arbeiter umschulen' },
        effects: { budget: -40, happiness: -15, cleanliness: +15 }
      }
    ]
  },
  {
    id: 'ne-river-tyne',
    regionId: 'northern-england',
    title: { tr: 'Tyne Nehri\'nin Temizlenmesi', en: 'Cleaning Up the River Tyne', de: 'Die Reinigung des Flusses Tyne' },
    description: { tr: 'Tersaneler kapandıktan yıllar sonra Tyne Nehri somonların dönebileceği kadar iyileşti — ama izleme bütçesi tehlikede.', en: 'Years after the shipyards closed, the River Tyne has recovered enough for salmon to return — but the monitoring budget is at risk.', de: 'Jahre nach der Schließung der Werften hat sich der Tyne so weit erholt, dass Lachse zurückkehren — doch das Budget für die Überwachung ist gefährdet.' },
    location: { provinces: ['Newcastle upon Tyne', 'Gateshead'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Su Kalitesi İzlemeyi Finanse Etmeye Devam Et', en: 'Keep Funding Water Quality Monitoring', de: 'Gewässerüberwachung weiter finanzieren' },
        effects: { budget: -50, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'İzleme Bütçesini Kes', en: 'Cut the Monitoring Budget', de: 'Überwachungsbudget kürzen' },
        effects: { budget: +30, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'ne-flood-defense',
    regionId: 'northern-england',
    title: { tr: 'Yorkshire\'da Sel Tehlikesi', en: 'Flood Danger in Yorkshire', de: 'Hochwassergefahr in Yorkshire' },
    description: { tr: 'Pennine\'lerdeki şiddetli yağışlar aşağıdaki vadi kasabalarının eskiyen sel savunmalarını sürekli zorluyor.', en: 'Heavy Pennine rainfall keeps overwhelming aging flood defenses in the valley towns below.', de: 'Starke Regenfälle in den Pennines überfordern immer wieder die alternden Hochwasserschutzanlagen der Talstädte.' },
    location: { provinces: ['Calderdale', 'Kirklees'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Sel Savunmalarını Yeniden İnşa Et', en: 'Rebuild the Flood Defenses', de: 'Hochwasserschutz neu aufbauen' },
        effects: { budget: -120, happiness: +15, cleanliness: +5 }
      },
      {
        text: { tr: 'Kum Torbaları ve Uyarılarla Yetin', en: 'Rely on Sandbags and Warnings', de: 'Auf Sandsäcke und Warnungen setzen' },
        effects: { budget: -20, happiness: -15 }
      }
    ]
  },

  // --- MIDLANDS ---
  {
    id: 'midlands-car-plant',
    regionId: 'midlands',
    title: { tr: 'Otomobil Fabrikası Emisyonları', en: 'The Car Plant\'s Emissions', de: 'Die Abgase der Autofabrik' },
    description: { tr: 'Büyük bir otomobil fabrikası bölgenin en büyük işvereni, aynı zamanda en büyük kirletici.', en: 'A major car plant is the region\'s biggest employer — and its biggest emitter.', de: 'Eine große Autofabrik ist der größte Arbeitgeber der Region — und ihr größter Verschmutzer.' },
    location: { provinces: ['Solihull', 'Coventry'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Daha Temiz Bir Üretim Hattı Zorunlu Kıl', en: 'Mandate a Cleaner Production Line', de: 'Saubere Produktionslinie vorschreiben' },
        effects: { budget: -100, cleanliness: +20 }
      },
      {
        text: { tr: 'Üretimi Olduğu Gibi Bırak', en: 'Leave Production As Is', de: 'Produktion unverändert lassen' },
        effects: { budget: +50, happiness: +5, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'midlands-canal-legacy',
    regionId: 'midlands',
    title: { tr: 'Kanal Ağının Sanayi Mirası', en: 'The Canal Network\'s Industrial Legacy', de: 'Das industrielle Erbe des Kanalnetzes' },
    description: { tr: 'Bölgenin tarihi kanalları hâlâ tabanlarında bir yüzyıllık sanayi tortusu taşıyor.', en: 'The region\'s historic canals still carry a century of industrial sediment on their beds.', de: 'Die historischen Kanäle der Region tragen noch immer ein Jahrhundert an industriellen Ablagerungen auf ihrem Grund.' },
    location: { provinces: ['Birmingham', 'Wolverhampton'] },
    tags: { pollution: ['water', 'soil'] },
    choices: [
      {
        text: { tr: 'Kanalları Tara ve Islah Et', en: 'Dredge and Restore the Canals', de: 'Kanäle ausbaggern und sanieren' },
        effects: { budget: -90, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Miras Merakı Olarak Bırak', en: 'Leave Them as a Heritage Curiosity', de: 'Als historische Kuriosität belassen' },
        effects: { happiness: +5, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'midlands-foundry-closure',
    regionId: 'midlands',
    title: { tr: 'Döküm Fabrikasının Kapanması', en: 'The Foundry Closure', de: 'Die Schließung der Gießerei' },
    description: { tr: 'Tarihi bir Black Country dökümhanesi yeni emisyon kurallarını karşılayamıyor ve kapanma tehlikesiyle karşı karşıya.', en: 'A historic Black Country foundry can\'t meet the new emissions rules and faces closure.', de: 'Eine historische Gießerei im Black Country kann die neuen Abgasvorschriften nicht erfüllen und steht vor der Schließung.' },
    location: { provinces: ['Dudley', 'Sandwell', 'Walsall'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Dönüştürmesine Yardım Et, Açık Kalsın', en: 'Help It Retrofit and Stay Open', de: 'Umrüstung unterstützen, offen halten' },
        effects: { budget: -110, happiness: +15, cleanliness: +10 }
      },
      {
        text: { tr: 'Kapanmasına İzin Ver', en: 'Let It Close', de: 'Schließen lassen' },
        effects: { budget: +20, happiness: -15, cleanliness: +15 }
      }
    ]
  },
  {
    id: 'midlands-warehouse-sprawl',
    regionId: 'midlands',
    title: { tr: 'Deponun Yeşil Kuşağı İşgali', en: 'Warehouses Sprawl Onto the Green Belt', de: 'Lagerhallen breiten sich auf den Grüngürtel aus' },
    description: { tr: 'E-ticaret depoları şehrin etrafındaki korunan yeşil kuşak arazisine yayılmaya devam ediyor.', en: 'E-commerce warehouses keep spreading onto protected green-belt land around the city.', de: 'E-Commerce-Lagerhallen breiten sich weiter auf geschütztes Grüngürtelland rund um die Stadt aus.' },
    location: { provinces: ['Northamptonshire', 'Warwickshire'] },
    tags: { pollution: ['landuse'] },
    choices: [
      {
        text: { tr: 'Depolara İzin Ver (İş, Lojistik Merkezi)', en: 'Approve the Warehouses (Jobs, Logistics Hub)', de: 'Lagerhallen genehmigen (Jobs, Logistikzentrum)' },
        effects: { budget: +110, happiness: -10, cleanliness: -15 }
      },
      {
        text: { tr: 'Yeşil Kuşağı Koru', en: 'Protect the Green Belt', de: 'Grüngürtel schützen' },
        effects: { budget: -30, happiness: +15, cleanliness: +10 }
      }
    ]
  },

  // --- WALES ---
  {
    id: 'wales-slate-quarry',
    regionId: 'wales',
    title: { tr: 'Terk Edilmiş Arduvaz Ocağı', en: 'The Abandoned Slate Quarry', de: 'Der stillgelegte Schieferbruch' },
    description: { tr: 'Kullanılmayan bir arduvaz ocağı vadide bir yara gibi duruyor — arazi tamamen ıslah mı edilsin, yoksa sanayi mirası turizmine mi açılsın?', en: 'A disused slate quarry scars a valley — restore the land fully, or open it as an industrial-heritage tourist site?', de: 'Ein stillgelegter Schieferbruch hinterlässt eine Narbe im Tal — das Land vollständig renaturieren oder als Industriedenkmal für Touristen öffnen?' },
    location: { provinces: ['Gwynedd'] },
    tags: { pollution: ['landuse', 'heritage'] },
    choices: [
      {
        text: { tr: 'Araziyi Tamamen Islah Et', en: 'Restore the Land Fully', de: 'Land vollständig renaturieren' },
        effects: { budget: -70, happiness: +5, cleanliness: +20 }
      },
      {
        text: { tr: 'Miras Turizm Alanı Olarak Aç', en: 'Open It as a Heritage Tourist Site', de: 'Als touristisches Denkmal öffnen' },
        dirty: false, // allowed only under strict terms
        effects: { budget: +50, happiness: +10, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'wales-coal-valley',
    regionId: 'wales',
    title: { tr: 'Maden Vadisinde Çökme Riski', en: 'Subsidence in the Coal Valley', de: 'Bergsenkung im Kohletal' },
    description: { tr: 'Eski bir maden vadisinin üzerindeki cüruf yığınları dengesiz ve aşağıdaki köyü tehdit ediyor.', en: 'Old slag heaps above a former mining valley are unstable and threaten the village below.', de: 'Alte Schlackenhalden über einem ehemaligen Bergbautal sind instabil und bedrohen das Dorf darunter.' },
    location: { provinces: ['Merthyr Tydfil', 'Rhondda, Cynon, Taff'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Cüruf Yığınlarını Sağlamlaştır', en: 'Stabilize the Slag Heaps', de: 'Schlackenhalden stabilisieren' },
        effects: { budget: -100, happiness: +20, cleanliness: +5 }
      },
      {
        text: { tr: 'Riskli Evleri Tahliye Et', en: 'Evacuate the At-Risk Homes Instead', de: 'Stattdessen gefährdete Häuser evakuieren' },
        effects: { budget: -50, happiness: -15 }
      }
    ]
  },
  {
    id: 'wales-afforestation',
    regionId: 'wales',
    title: { tr: 'Ağaçlandırma mı Koyun Otlatma mı', en: 'Afforestation vs. Sheep Grazing', de: 'Aufforstung gegen Schafweide' },
    description: { tr: 'Ulusal bir ağaçlandırma hedefi, tepe çiftliklerinin otlak arazisini yeni ormana dönüştürecek.', en: 'A national afforestation target would convert hill-farm grazing land into new forest.', de: 'Ein nationales Aufforstungsziel würde Weideland der Hügelbauern in neuen Wald verwandeln.' },
    location: { provinces: ['Powys', 'Ceredigion'] },
    tags: { pollution: ['landuse'] },
    choices: [
      {
        text: { tr: 'Ağaçlandırmaya Öncelik Ver', en: 'Prioritize Afforestation', de: 'Aufforstung priorisieren' },
        effects: { budget: -40, happiness: -15, cleanliness: +20 }
      },
      {
        text: { tr: 'Çiftçilerin Otlak Arazisini Koru', en: 'Protect the Hill Farmers\' Grazing Land', de: 'Weideland der Hügelbauern schützen' },
        effects: { budget: +20, happiness: +10, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'wales-hydro-valley',
    regionId: 'wales',
    title: { tr: 'Snowdonia\'da Hidroelektrik Planı', en: 'A Hydro Plan for Snowdonia', de: 'Ein Wasserkraftplan für Snowdonia' },
    description: { tr: 'Snowdonia vadisindeki yeni bir hidroelektrik projesi temiz enerji vadediyor ama nadir bir habitatı sular altında bırakacak.', en: 'A new hydro scheme in a Snowdonia valley promises clean power but would flood a rare habitat.', de: 'Ein neues Wasserkraftprojekt in einem Snowdonia-Tal verspricht sauberen Strom, würde aber einen seltenen Lebensraum überfluten.' },
    location: { provinces: ['Gwynedd', 'Conwy'] },
    tags: { pollution: ['energy', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Hidroelektrik Projesini İnşa Et', en: 'Build the Hydro Scheme', de: 'Wasserkraftprojekt bauen' },
        effects: { budget: +50, happiness: -5, cleanliness: +10 }
      },
      {
        text: { tr: 'Bunun Yerine Habitatı Koru', en: 'Protect the Habitat Instead', de: 'Stattdessen den Lebensraum schützen' },
        effects: { budget: -30, happiness: +10, cleanliness: +10 }
      }
    ]
  },

  // --- SOUTHERN ENGLAND ---
  {
    id: 'se-ulez',
    regionId: 'southern-england',
    title: { tr: 'Düşük Emisyon Bölgesi Genişletmesi', en: 'Low-Emission Zone Expansion', de: 'Ausweitung der Umweltzone' },
    description: { tr: 'Şehrin düşük emisyon bölgesini genişletmek dumanı azaltır ama en çok eski araç sahiplerini vurur.', en: 'Expanding the city\'s low-emission zone would cut smog but hits owners of older cars hardest.', de: 'Die Ausweitung der städtischen Umweltzone würde den Smog verringern, träfe aber Besitzer älterer Autos am härtesten.' },
    location: { provinces: ['Bromley', 'Croydon', 'Hillingdon'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Bölgeyi Genişlet', en: 'Expand the Zone', de: 'Zone ausweiten' },
        effects: { budget: +40, happiness: -15, cleanliness: +25 }
      },
      {
        text: { tr: 'Genişletmeyi Ertele', en: 'Hold Off on Expansion', de: 'Ausweitung zurückstellen' },
        effects: { budget: -10, happiness: +10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'se-thames-quality',
    regionId: 'southern-england',
    title: { tr: 'Thames Nehri\'ne Kanalizasyon Taşkını', en: 'Sewage Overflow Into the Thames', de: 'Abwasserüberlauf in die Themse' },
    description: { tr: 'Viktorya dönemi kanalizasyon şebekesi her şiddetli yağmurda Thames Nehri\'ne taşıyor.', en: 'Aging Victorian-era sewers overflow into the Thames every time it rains heavily.', de: 'Die alternde viktorianische Kanalisation läuft bei jedem starken Regen in die Themse über.' },
    location: { provinces: ['Richmond upon Thames', 'Hammersmith and Fulham', 'Greenwich'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Kanalizasyon Yükseltmesini Finanse Et', en: 'Fund the Sewer Upgrade', de: 'Kanalisationsausbau finanzieren' },
        effects: { budget: -170, happiness: +15, cleanliness: +25 }
      },
      {
        text: { tr: 'Sadece En Kötü Taşkın Noktalarını Onar', en: 'Patch Only the Worst Overflow Points', de: 'Nur die schlimmsten Überlaufstellen ausbessern' },
        effects: { budget: -50, cleanliness: +5 }
      }
    ]
  },
  {
    id: 'se-green-belt-housing',
    regionId: 'southern-england',
    title: { tr: 'Yeşil Kuşakta Konut Baskısı', en: 'Housing Pressure on the Green Belt', de: 'Wohnungsdruck auf den Grüngürtel' },
    description: { tr: 'Ciddi bir konut kıtlığı, geliştiricileri korunan yeşil kuşak arazisine göz dikmeye itiyor.', en: 'A severe housing shortage is pushing developers to eye protected green-belt land.', de: 'Ein schwerer Wohnungsmangel lässt Bauträger nach geschütztem Grüngürtelland verlangen.' },
    location: { provinces: ['Surrey', 'Hertfordshire'] },
    tags: { pollution: ['landuse'] },
    choices: [
      {
        text: { tr: 'Sınırlı Yeşil Kuşak Gelişimine İzin Ver', en: 'Allow Limited Green-Belt Development', de: 'Begrenzte Bebauung des Grüngürtels erlauben' },
        effects: { budget: +130, happiness: -10, cleanliness: -15 }
      },
      {
        text: { tr: 'Yeşil Kuşağı Koru, Yoğun İnşa Et', en: 'Protect the Green Belt, Build Densely Instead', de: 'Grüngürtel schützen, stattdessen dicht bauen' },
        effects: { budget: -40, happiness: +10, cleanliness: +10 }
      }
    ]
  },
  {
    id: 'se-financial-district-energy',
    regionId: 'southern-england',
    title: { tr: 'Finans Merkezinin Enerji Talebi', en: 'The Financial District\'s Energy Demands', de: 'Der Energiebedarf des Finanzviertels' },
    description: { tr: 'Şehrin cam ofis kuleleri, gece gündüz süren işlem salonları ve sunucular için devasa enerji talep ediyor.', en: 'The city\'s glass office towers demand enormous power for round-the-clock trading floors and servers.', de: 'Die gläsernen Bürotürme der Stadt benötigen enorme Energiemengen für rund um die Uhr laufende Handelsräume und Server.' },
    location: { provinces: ['City', 'Tower Hamlets'] },
    tags: { pollution: ['energy'] },
    choices: [
      {
        text: { tr: 'Verimlilik Dönüşümünü Zorunlu Kıl', en: 'Mandate Efficiency Retrofits', de: 'Effizienzsanierungen vorschreiben' },
        effects: { budget: -90, cleanliness: +15 }
      },
      {
        text: { tr: 'Kulelerin Kendi Enerjisini Yönetmesine İzin Ver', en: 'Leave Towers to Manage Their Own Energy', de: 'Türme ihre eigene Energie verwalten lassen' },
        effects: { budget: +60, cleanliness: -10 }
      }
    ]
  },

  // --- NORTHERN IRELAND ---
  {
    id: 'ni-shipyard-titanic',
    regionId: 'northern-ireland',
    title: { tr: 'Tersane Mirasının Yeniden Kullanımı', en: 'Repurposing the Shipyard\'s Legacy', de: 'Die Nachnutzung des Werftgeländes' },
    description: { tr: 'Titanic\'i inşa eden tarihi tersane büyük ölçüde atıl duruyor — alan yeniden mi geliştirilsin, miras olarak mı korunsun?', en: 'The historic shipyard that built the Titanic sits mostly idle — redevelop the site, or preserve it as heritage?', de: 'Die historische Werft, in der die Titanic gebaut wurde, liegt größtenteils brach — das Gelände neu entwickeln oder als Denkmal erhalten?' },
    location: { provinces: ['Belfast'] },
    tags: { pollution: ['heritage', 'soil'] },
    choices: [
      {
        text: { tr: 'Yeşil Sanayi İçin Yeniden Geliştir', en: 'Redevelop for Green Industry', de: 'Für grüne Industrie neu entwickeln' },
        effects: { budget: -100, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Miras/Turizm Alanı Olarak Koru', en: 'Preserve It as a Heritage/Tourist Site', de: 'Als Denkmal und Touristenziel erhalten' },
        effects: { budget: +40, happiness: +15 }
      }
    ]
  },
  {
    id: 'ni-lough-neagh',
    regionId: 'northern-ireland',
    seasons: [1],
    title: { tr: 'Lough Neagh\'de Yosun Patlaması', en: 'Algae Bloom in Lough Neagh', de: 'Algenblüte im Lough Neagh' },
    description: { tr: 'Tarımsal akış, bölgenin en büyük gölünde zehirli bir yosun patlamasını tetikledi.', en: 'Agricultural runoff has triggered a toxic algae bloom across the region\'s largest lake.', de: 'Landwirtschaftliche Abflüsse haben eine giftige Algenblüte im größten See der Region ausgelöst.' },
    location: { provinces: ['Antrim', 'Craigavon', 'Magherafelt'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Tarımsal Akışı Sıkı Denetle', en: 'Regulate Farm Runoff Strictly', de: 'Landwirtschaftliche Abflüsse streng regulieren' },
        effects: { budget: -80, happiness: -15, cleanliness: +25 }
      },
      {
        text: { tr: 'Çiftçilere Sadece Gönüllü Rehberlik Sun', en: 'Offer Farmers Voluntary Guidance Only', de: 'Landwirten nur freiwillige Beratung anbieten' },
        effects: { budget: -10, happiness: +5, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'ni-peace-investment',
    regionId: 'northern-ireland',
    title: { tr: 'Barış Sonrası Kalkınma Yatırımı', en: 'Post-Peace Regeneration Investment', de: 'Investitionen in die Nachfriedensregion' },
    description: { tr: 'Uluslararası kalkınma fonu mevcut, ama ancak hazinenin zar zor karşılayabileceği yerel yatırımla eşleştirilirse.', en: 'International regeneration funding is available, but only if matched by local investment the treasury can barely afford.', de: 'Internationale Fördermittel für den Wiederaufbau stehen bereit, aber nur bei einer lokalen Kofinanzierung, die die Kasse kaum stemmen kann.' },
    location: { provinces: ['Belfast', 'Derry'] },
    tags: { pollution: ['landuse'] },
    choices: [
      {
        text: { tr: 'Fonu Eşleştir', en: 'Match the Funding', de: 'Kofinanzierung leisten' },
        effects: { budget: -120, happiness: +20, cleanliness: +10 }
      },
      {
        text: { tr: 'Reddet, Bütçe Çok Sıkı', en: 'Decline, the Budget Is Too Tight', de: 'Ablehnen, Budget zu knapp' },
        effects: { budget: +10, happiness: -15 }
      }
    ]
  },
  {
    id: 'ni-dairy-runoff',
    regionId: 'northern-ireland',
    title: { tr: 'Tarımsal Akışın Nehirlere Etkisi', en: 'Agricultural Runoff Into the Rivers', de: 'Landwirtschaftliche Abflüsse in die Flüsse' },
    description: { tr: 'Yoğun süt sığırcılığı akıntısı kırsal nehirleri yosunla boğuyor ve balık stoklarını öldürüyor.', en: 'Intensive dairy farming runoff is choking rural rivers with algae and killing fish stocks.', de: 'Abflüsse aus der intensiven Milchviehhaltung ersticken ländliche Flüsse mit Algen und töten Fischbestände.' },
    location: { provinces: ['Armagh', 'Banbridge', 'Omagh'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Çiftlikler İçin Gübre Depolama Yükseltmesini Finanse Et', en: 'Fund Slurry Storage Upgrades for Farms', de: 'Gülle-Lagerung der Höfe modernisieren' },
        effects: { budget: -90, happiness: -5, cleanliness: +20 }
      },
      {
        text: { tr: 'Tarım Uygulamalarını Değiştirme', en: 'Leave Farming Practices Unchanged', de: 'Landwirtschaftliche Praktiken unverändert lassen' },
        effects: { budget: +30, happiness: +5, cleanliness: -15 }
      }
    ]
  },

  // ---------------------------------------------------------------------
  // ADDITIONAL EVENTS — grows the no-repeat pool so crises don't feel
  // like they're on a short loop over a long run.
  // ---------------------------------------------------------------------

  // --- Genel Olaylar (More Global Events) ---
  {
    id: 'urban-heatwave',
    seasons: [1],
    title: { tr: 'Kentsel Isı Dalgası', en: 'Urban Heatwave', de: 'Städtische Hitzewelle' },
    description: { tr: 'Rekor sıcaklıklar şebekeyi zorluyor ve halk soğuma merkezleri talep ediyor.', en: 'Record heat is straining the power grid, and residents are demanding cooling centers.', de: 'Rekordhitze belastet das Stromnetz, und die Bevölkerung fordert Kühlzentren.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['air', 'hazard'] },
    sources: [
      { label: 'EPA (ABD): ağaçlar şehirleri nasıl serinletir', url: 'https://www.epa.gov/heat-islands/trees-and-vegetation', status: 'partly-verified' },
      { label: 'DSÖ: sıcak ve sağlık bilgi notu (Climate-ADAPT)', url: 'https://climate-adapt.eea.europa.eu/en/metadata/guidances/who-factsheet-on-heat-and-health/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Halka Açık Soğuma Merkezleri Aç', en: 'Open Public Cooling Centers', de: 'Öffentliche Kühlzentren eröffnen' },
        effects: { budget: -60, happiness: +15 },
        outcome: {
          what: { tr: 'Yaşlılar ve küçük çocuklu aileler günün en sıcak saatlerini serin salonlarda geçirdi. Şehrin kendisi serinlemedi.', en: 'Older people and families with small children spent the hottest hours in cool halls. The city itself did not cool down.', de: 'Ältere Menschen und Familien mit kleinen Kindern verbrachten die heißesten Stunden in kühlen Räumen. Die Stadt selbst kühlte nicht ab.' },
          why: { tr: 'Dünya Sağlık Örgütü, sıcağın sağlığa verdiği zararın büyük ölçüde önlenebilir olduğunu söylüyor. Merkezler bugünü kurtarır; şehri asıl serinleten ağaç ve gölgedir.', en: 'The World Health Organization says most of the harm heat does to health can be prevented. Centres save today; trees and shade are what cool a city.', de: 'Laut Weltgesundheitsorganisation lassen sich Hitzeschäden für die Gesundheit weitgehend vermeiden. Zentren retten den heutigen Tag; Bäume und Schatten kühlen die Stadt.' }
        }
      },
      {
        text: { tr: 'Enerji Tasarrufu Çağrısı Yap', en: 'Issue an Energy-Saving Appeal', de: 'Zum Energiesparen aufrufen' },
        effects: { happiness: -10, cleanliness: +5 },
        outcome: {
          what: { tr: 'Şebeke rahatladı ve kesinti olmadı. Klimasını kapatan yaşlılar zor günler geçirdi.', en: 'The grid coped and there was no blackout. Older people who switched off their air conditioning struggled.', de: 'Das Netz hielt, der Strom fiel nicht aus. Ältere Menschen, die ihre Klimaanlage ausschalteten, hatten es schwer.' },
          why: { tr: 'Tasarruf şebekeyi korur ama yükü en çok serinliğe ihtiyacı olana bırakır. Binaları gölgeleyen ağaçlar klima ihtiyacını azaltır, böylece kimse ikisinden birini seçmek zorunda kalmaz.', en: 'Saving power protects the grid but leaves the burden on those who need cooling most. Trees that shade buildings cut the need for air conditioning, so nobody has to choose.', de: 'Sparen schützt das Netz, lässt die Last aber bei denen, die Kühlung am nötigsten haben. Bäume, die Gebäude beschatten, senken den Klimabedarf, und niemand muss wählen.' }
        }
      }
    ]
  },
  {
    id: 'microplastic-water',
    title: { tr: 'İçme Suyunda Mikroplastik', en: 'Microplastics in the Drinking Water', de: 'Mikroplastik im Trinkwasser' },
    description: { tr: 'Yeni bir çalışma musluk suyunda endişe verici düzeyde mikroplastik parçacığı buldu.', en: 'A new study has found worrying levels of microplastic particles in tap water.', de: 'Eine neue Studie hat besorgniserregende Mengen an Mikroplastikpartikeln im Leitungswasser gefunden.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['water', 'waste'] },
    sources: [
      { label: 'DSÖ: içme suyunda mikroplastik (2019)', url: 'https://www.who.int/news-room/detail/22-08-2019-who-calls-for-more-research-into-microplastics-and-a-crackdown-on-plastic-pollution', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Gelişmiş Filtrasyona Yatırım Yap', en: 'Invest in Advanced Filtration', de: 'In fortschrittliche Filtration investieren' },
        effects: { budget: -100, cleanliness: +20 },
        outcome: {
          what: { tr: 'Tesise ince filtreler takıldı. Sudaki parçacıklar belirgin biçimde azaldı.', en: 'Fine filters were fitted at the plant. The particles in the water dropped clearly.', de: 'Im Werk wurden feine Filter eingebaut. Die Partikel im Wasser gingen deutlich zurück.' },
          why: { tr: 'Dünya Sağlık Örgütü’ne göre filtreleme en etkili yöntemdir; atık su arıtma, mikroplastiğin yüzde 90’ından fazlasını tutabilir. Yine de kaynağı kurutmaz: plastik kullanımı azalmadıkça filtre hep dolar.', en: 'According to the World Health Organization, filtration works best, and wastewater treatment can remove more than 90 percent of microplastics. It does not close the source: until less plastic is used, the filter keeps filling up.', de: 'Laut Weltgesundheitsorganisation wirkt Filtration am besten; Kläranlagen können mehr als 90 Prozent des Mikroplastiks entfernen. Die Quelle versiegt dadurch nicht: Solange nicht weniger Plastik verbraucht wird, füllt sich der Filter weiter.' }
        }
      },
      {
        text: { tr: 'Sonuçları Kamuoyuna Açıklama', en: "Don't Publicize the Results", de: 'Ergebnisse nicht veröffentlichen' },
        effects: { happiness: +5, cleanliness: -15 },
        outcome: {
          what: { tr: 'Bir süre kimse sormadı. Su aynı kaldı, çalışmayı yapan ekip sessizce işten ayrıldı.', en: 'For a while nobody asked. The water stayed the same, and the team behind the study quietly left.', de: 'Eine Weile fragte niemand. Das Wasser blieb gleich, und das Team hinter der Studie ging still.' },
          why: { tr: 'Dünya Sağlık Örgütü mikroplastiğin sağlığa etkisini anlamak için daha çok araştırma istiyor. Sonucu saklamak riski azaltmaz, yalnızca önlem almayı geciktirir.', en: 'The World Health Organization is asking for more research to understand what microplastics do to health. Hiding a result does not lower the risk, it only delays action.', de: 'Die Weltgesundheitsorganisation fordert mehr Forschung, um die Wirkung von Mikroplastik auf die Gesundheit zu verstehen. Ein verschwiegenes Ergebnis senkt das Risiko nicht, es verzögert nur das Handeln.' }
        }
      }
    ]
  },
  {
    id: 'green-jobs-training',
    title: { tr: 'Yeşil İş Eğitimi Talebi', en: 'A Call for Green Jobs Training', de: 'Forderung nach Ausbildung für grüne Jobs' },
    description: { tr: 'İşsiz gençler yenilenebilir enerji sektöründe iş bulmak için eğitim programı talep ediyor.', en: 'Unemployed young people are demanding a training program to find jobs in the renewable energy sector.', de: 'Arbeitslose junge Menschen fordern ein Ausbildungsprogramm für Jobs im Sektor erneuerbare Energien.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['energy'] },
    sources: [
      { label: 'ILO ve IRENA: Yenilenebilir Enerji ve İstihdam 2025', url: 'https://www.ilo.org/publications/renewable-energy-and-jobs-annual-review-2025', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Programı Finanse Et', en: 'Fund the Program', de: 'Programm finanzieren' },
        effects: { budget: -90, happiness: +20, cleanliness: +5 },
        outcome: {
          what: { tr: 'İlk mezunlar panel ve türbin bakımında işe başladı. Kurs doldu, bekleme listesi oluştu.', en: 'The first graduates started work maintaining panels and turbines. The course filled up and a waiting list formed.', de: 'Die ersten Absolventen begannen mit der Wartung von Modulen und Turbinen. Der Kurs war voll, eine Warteliste entstand.' },
          why: { tr: 'Panel satın alınabilir ama onu kuracak usta yetiştirilir. 2024’te dünyada yaklaşık 16,6 milyon kişi yenilenebilir enerjide çalışıyordu; bu işler eğitimli insana gidiyor.', en: 'You can buy a panel, but the person who installs it has to be trained. About 16.6 million people worked in renewable energy in 2024, and those jobs go to people with the skills.', de: 'Ein Modul kann man kaufen, die Fachkraft für den Einbau muss man ausbilden. 2024 arbeiteten rund 16,6 Millionen Menschen in den erneuerbaren Energien; diese Stellen gehen an ausgebildete Leute.' }
        }
      },
      {
        text: { tr: 'Özel Sektörün Öncülük Etmesini Bekle', en: 'Wait for the Private Sector to Lead', de: 'Auf die Privatwirtschaft warten' },
        effects: { happiness: -10 },
        outcome: {
          what: { tr: 'Şirketler hazır usta aradı, bulamayınca başka bölgeden getirdi. Gençler beklemeye devam etti.', en: 'Companies looked for trained workers and, finding none, brought them in from elsewhere. The young people kept waiting.', de: 'Die Firmen suchten Fachkräfte, fanden keine und holten sie von anderswo. Die jungen Leute warteten weiter.' },
          why: { tr: 'Eğitimin parasını bir şirket verir ama usta rakibe geçebilir. Bu yüzden herkes başkasının eğitmesini bekler ve boşluğu çoğu zaman kamu doldurur.', en: 'One company pays for the training, but the worker may leave for a competitor. So everyone waits for someone else to train, and the public often has to fill the gap.', de: 'Eine Firma bezahlt die Ausbildung, doch die Fachkraft kann zur Konkurrenz wechseln. So warten alle darauf, dass andere ausbilden, und oft muss die öffentliche Hand einspringen.' }
        }
      }
    ]
  },

  // --- Marmara (More) ---
  {
    id: 'marmara-earthquake-retrofit',
    regionId: 'marmara',
    title: { tr: 'Deprem Güçlendirme Tartışması', en: 'The Earthquake Retrofit Debate', de: 'Die Debatte um die Erdbebensicherung' },
    description: { tr: 'Uzmanlar İstanbul\'daki binlerce binanın büyük depreme dayanamayacağını uyarıyor, ama güçlendirme maliyeti devasa.', en: "Experts warn thousands of Istanbul buildings won't survive the big one, but retrofitting costs are enormous.", de: 'Experten warnen, dass Tausende Gebäude in Istanbul dem großen Beben nicht standhalten würden, doch die Nachrüstung ist enorm teuer.' },
    location: { provinces: ['İstanbul'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Zorunlu Güçlendirmeyi Başlat', en: 'Launch Mandatory Retrofitting', de: 'Verpflichtende Nachrüstung einführen' },
        effects: { budget: -180, happiness: +10 }
      },
      {
        text: { tr: 'Gönüllü Teşvik Programı Sun', en: 'Offer a Voluntary Incentive Program', de: 'Freiwilliges Förderprogramm anbieten' },
        effects: { budget: -50, happiness: -5 }
      }
    ]
  },
  {
    id: 'marmara-bosphorus-traffic',
    regionId: 'marmara',
    title: { tr: 'Boğaz\'da Gemi Trafiği Kirliliği', en: 'Bosphorus Shipping Traffic Pollution', de: 'Schiffsverkehrsverschmutzung am Bosporus' },
    description: { tr: 'Boğaz\'dan geçen yoğun tanker trafiği hem kaza riskini hem hava kirliliğini artırıyor.', en: 'Heavy tanker traffic through the Bosphorus is raising both accident risk and air pollution.', de: 'Der dichte Tankerverkehr durch den Bosporus erhöht sowohl das Unfallrisiko als auch die Luftverschmutzung.' },
    location: { provinces: ['İstanbul'], basin: 'İstanbul Boğazı' },
    tags: { pollution: ['air', 'marine'] },
    choices: [
      {
        text: { tr: 'Trafik Kontrolünü Sıkılaştır', en: 'Tighten Traffic Control', de: 'Verkehrskontrolle verschärfen' },
        effects: { budget: -40, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'Ticareti Aksatma', en: "Don't Disrupt Trade", de: 'Handel nicht stören' },
        effects: { budget: +50, cleanliness: -10 }
      }
    ]
  },

  // --- Ege / Aegean (More) ---
  {
    id: 'aegean-beach-erosion',
    regionId: 'aegean',
    title: { tr: 'Kumsal Erozyonu', en: 'Beach Erosion', de: 'Strandabtragung' },
    description: { tr: 'Aşırı otel inşaatı Ege kıyılarındaki kumsalları hızla eritiyor.', en: 'Overdevelopment of hotels is rapidly eroding beaches along the Aegean coast.', de: 'Übermäßiger Hotelbau lässt die Strände an der Ägäisküste rapide erodieren.' },
    location: { provinces: ['Muğla', 'Aydın', 'İzmir'] },
    tags: { pollution: ['landuse', 'marine'] },
    choices: [
      {
        text: { tr: 'Kıyı İnşaatını Sınırla', en: 'Restrict Coastal Construction', de: 'Küstenbebauung einschränken' },
        effects: { budget: -50, happiness: -10, cleanliness: +15 }
      },
      {
        text: { tr: 'İnşaata Devam Et', en: 'Let Construction Continue', de: 'Bau fortsetzen lassen' },
        effects: { budget: +90, happiness: +5, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'aegean-sponge-divers',
    regionId: 'aegean',
    title: { tr: 'Sünger Avcılığında Aşırı Avlanma', en: 'Overfishing the Sponge Beds', de: 'Überfischung der Schwammgründe' },
    description: { tr: 'Bodrum açıklarındaki sünger yatakları geleneksel dalgıçların aşırı avlanması yüzünden tükeniyor.', en: "Sponge beds off Bodrum are being depleted by traditional divers' overharvesting.", de: 'Die Schwammgründe vor Bodrum werden durch die Überfischung traditioneller Taucher erschöpft.' },
    location: { provinces: ['Muğla'] },
    tags: { pollution: ['biodiversity', 'marine'] },
    choices: [
      {
        text: { tr: 'Avlanma Kotası Getir', en: 'Introduce a Harvest Quota', de: 'Fangquote einführen' },
        effects: { budget: -20, happiness: -10, cleanliness: +15 }
      },
      {
        text: { tr: 'Geleneği Serbest Bırak', en: 'Leave the Tradition Unregulated', de: 'Tradition unreguliert lassen' },
        effects: { budget: +10, happiness: +10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'aegean-izmir-bay-fish-kill',
    regionId: 'aegean',
    seasons: [1],
    title: { tr: 'Körfezde Balıklar Kıyıya Vurdu', en: 'Dead Fish in the Bay', de: 'Tote Fische in der Bucht' },
    description: { tr: "İzmir İç Körfezi'nde ölü balıklar kıyıya vurdu, koku kente yayıldı. Ağustos ve Eylül 2024'te de aynısı oldu; bilim insanları suda yosun patlaması ve arıtılmamış atıksu izi buldu.", en: 'Dead fish have washed ashore in the inner Bay of İzmir and the smell has reached the city. The same happened in August and September 2024, when scientists found algal blooms and signs of untreated wastewater.', de: 'In der inneren Bucht von İzmir treiben tote Fische ans Ufer, der Gestank zieht in die Stadt. Im August und September 2024 war es genauso: Forschende fanden Algenblüten und Spuren von ungeklärtem Abwasser.' },
    location: { provinces: ['İzmir'], basin: 'İzmir Körfezi' },
    tags: { pollution: ['marine', 'water', 'biodiversity'], mechanisms: ['eutrophication', 'nutrient-loading'] },
    sources: [
      { label: "Vatan: Dokuz Eylül Üniversitesi'nin İzmir Körfezi raporu (Ekim 2024)", url: 'https://www.gazetevatan.com/galeri/bilim-insanlari-izmir-korfezi-raporunu-acikladi-2179919', status: 'partly-verified' },
      { label: 'Gümüş ve Bayhan 2025, MEMBA: 2024 İzmir Körfezi balık ölümleri', url: 'https://dergipark.org.tr/tr/download/article-file/5141697', status: 'verified' },
      { label: 'DHA: İzmir Körfezi Acil ve Kısa Vadeli Eylem Planı (Ekim 2024)', url: 'https://www.dha.com.tr/gundem/cevre-sehircilik-ve-iklim-degisikligi-bakanligi-izmir-korfezi-icin-eylem-planini-aciklandi-2516795', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Ölü Balıkları Topla', en: 'Collect the Dead Fish', de: 'Tote Fische einsammeln' },
        effects: { budget: -40, happiness: +10, cleanliness: 0 },
        delayed: [
          {
            inDays: 10,
            effects: { happiness: -5, cleanliness: -10 },
            message: { tr: 'Körfez yeniden kokuyor: suya giren atık hiç azalmamıştı.', en: 'The bay smells again: the waste going into the water never went down.', de: 'Die Bucht stinkt wieder: Der Abwassereintrag war nie gesunken.' }
          }
        ],
        outcome: {
          what: { tr: 'Kıyı birkaç günde temizlendi, şikayetler azaldı. Suyun kendisi değişmedi.', en: 'The shore was clean within days and complaints dropped. The water itself did not change.', de: 'Das Ufer war in wenigen Tagen sauber, die Beschwerden ließen nach. Das Wasser selbst blieb, wie es war.' },
          why: { tr: 'Balıkları öldüren etkenlerin başında oksijensizlik gelir. Atıksudaki azot ve fosfor yosunu besler; yosun ölüp dibe çöker, çürürken sudaki oksijeni tüketir.', en: 'Lack of oxygen is a main cause of the deaths. Nitrogen and phosphorus in wastewater feed the algae; the algae die, sink and use up the oxygen as they rot.', de: 'Eine Hauptursache ist Sauerstoffmangel. Stickstoff und Phosphor aus dem Abwasser nähren die Algen; sie sterben, sinken ab und verbrauchen beim Verrotten den Sauerstoff.' }
        }
      },
      {
        text: { tr: 'Arıtma Tesisini Yenile', en: 'Upgrade the Treatment Plant', de: 'Kläranlage erneuern' },
        effects: { budget: -180, happiness: +5, cleanliness: +25 },
        outcome: {
          what: { tr: 'Bakım ve ek kapasite pahalıya geldi. Körfeze giden azot ve fosfor azaldı, su yavaş yavaş toparlandı.', en: 'Repairs and extra capacity were expensive. Less nitrogen and phosphorus reached the bay, and the water slowly recovered.', de: 'Wartung und Ausbau waren teuer. Weniger Stickstoff und Phosphor gelangten in die Bucht, das Wasser erholte sich langsam.' },
          why: { tr: 'İç körfezde su az yenilenir, giren kirlilik orada kalır. Bu yüzden onu körfeze varmadan tutmak gerekir; 2024 eylem planı da işe arıtma tesisinden başlıyordu.', en: 'Water in the inner bay is renewed slowly, so pollution that gets in stays in. It has to be stopped before it arrives; the 2024 action plan also started with the treatment plant.', de: 'In der inneren Bucht erneuert sich das Wasser kaum, Schmutz bleibt dort. Man muss ihn vorher abfangen; auch der Aktionsplan von 2024 begann bei der Kläranlage.' }
        }
      },
      {
        text: { tr: 'Kaçak Bağlantıları Bul ve Kapat', en: 'Find and Close Illegal Connections', de: 'Illegale Anschlüsse finden und schließen' },
        effects: { budget: -70, happiness: -10, cleanliness: +15 },
        outcome: {
          what: { tr: 'Yağmur suyu hattına bağlanmış atık boruları tek tek kapatıldı. Ceza yiyen işletmeler tepki gösterdi, derelerden gelen kirlilik azaldı.', en: 'Waste pipes tied into the storm drains were closed one by one. Fined businesses protested, and less pollution came down the streams.', de: 'Abwasserrohre am Regenwassernetz wurden eins nach dem anderen geschlossen. Bestrafte Betriebe protestierten, über die Bäche kam weniger Schmutz.' },
          why: { tr: 'Kirlilik körfeze tek bir borudan girmez: kentten, sanayiden ve tarladan derelerle de gelir. Tesisi yenilemek bu kısmı yakalamaz.', en: 'Pollution does not enter the bay through one pipe: streams also carry it from the city, industry and farmland. A better plant does not catch that part.', de: 'Der Schmutz kommt nicht nur aus einem Rohr: Bäche bringen ihn auch aus Stadt, Industrie und Landwirtschaft. Eine bessere Kläranlage fängt diesen Teil nicht ab.' }
        }
      }
    ]
  },

  // --- Akdeniz / Mediterranean (More) ---
  {
    id: 'med-greenhouse-plastic',
    regionId: 'mediterranean',
    title: { tr: 'Sera Plastiği Kirliliği', en: 'Greenhouse Plastic Pollution', de: 'Plastikmüll aus Gewächshäusern' },
    description: { tr: 'Antalya\'nın seracılık bölgesinde kullanılmış plastik örtüler tarlalarda ve derelerde birikiyor.', en: "Used plastic sheeting from Antalya's greenhouse belt is piling up in fields and streams.", de: 'Gebrauchte Plastikfolien aus dem Gewächshausgürtel von Antalya häufen sich auf Feldern und in Bächen an.' },
    location: { provinces: ['Antalya'] },
    tags: { pollution: ['waste', 'soil'] },
    choices: [
      {
        text: { tr: 'Geri Dönüşüm Zorunluluğu Getir', en: 'Mandate Plastic Recycling', de: 'Recyclingpflicht einführen' },
        effects: { budget: -60, happiness: -5, cleanliness: +20 }
      },
      {
        text: { tr: 'Çiftçilere Karışma', en: "Don't Interfere with Farmers", de: 'Landwirte nicht einschränken' },
        effects: { budget: +20, happiness: +5, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'med-citrus-irrigation',
    regionId: 'mediterranean',
    seasons: [1],
    title: { tr: 'Narenciye Sulamasında Su Kıtlığı', en: 'Water Scarcity in Citrus Irrigation', de: 'Wasserknappheit bei der Zitrusbewässerung' },
    description: { tr: 'Kuraklık narenciye bahçelerini sulayan yeraltı sularını tüketiyor.', en: 'Drought is depleting the groundwater that irrigates the citrus orchards.', de: 'Dürre erschöpft das Grundwasser, das die Zitrushaine bewässert.' },
    location: { provinces: ['Mersin', 'Adana', 'Antalya'] },
    tags: { pollution: ['groundwater'] },
    choices: [
      {
        text: { tr: 'Damla Sulamaya Geçişi Sübvanse Et', en: 'Subsidize the Switch to Drip Irrigation', de: 'Umstieg auf Tröpfchenbewässerung subventionieren' },
        effects: { budget: -100, happiness: +5, cleanliness: +10 }
      },
      {
        text: { tr: 'Çiftçileri Kendi Başına Bırak', en: 'Leave Farmers to Manage on Their Own', de: 'Landwirte auf sich allein gestellt lassen' },
        effects: { happiness: -15, cleanliness: -5 }
      }
    ]
  },

  // --- İç Anadolu / Anatolian (More) ---
  {
    id: 'anatolian-ankara-traffic',
    regionId: 'anatolian',
    seasons: [3],
    title: { tr: 'Ankara\'da Trafik Emisyonu', en: 'Traffic Emissions in Ankara', de: 'Verkehrsemissionen in Ankara' },
    description: { tr: 'Başkentteki artan araç sayısı kış aylarında hava kalitesini ciddi düşürüyor.', en: "The capital's growing car count is seriously worsening winter air quality.", de: 'Die wachsende Zahl an Autos in der Hauptstadt verschlechtert die Luftqualität im Winter erheblich.' },
    location: { provinces: ['Ankara'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Toplu Taşımaya Yatırım Yap', en: 'Invest in Public Transit', de: 'In den öffentlichen Nahverkehr investieren' },
        effects: { budget: -110, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Araç Sahiplerine Dokunma', en: "Don't Touch Car Owners", de: 'Autobesitzer nicht belasten' },
        effects: { budget: +20, happiness: +5, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'anatolian-cappadocia-balloons',
    regionId: 'anatolian',
    title: { tr: 'Kapadokya\'da Balon Turizmi Baskısı', en: 'Balloon Tourism Pressure in Cappadocia', de: 'Ballontourismus-Druck in Kappadokien' },
    description: { tr: 'Her sabah gökyüzünü dolduran yüzlerce sıcak hava balonu gürültü ve yakıt emisyonu şikayetlerine yol açıyor.', en: 'Hundreds of hot-air balloons filling the sky each morning are drawing complaints about noise and fuel emissions.', de: 'Hunderte Heißluftballons, die jeden Morgen den Himmel füllen, sorgen für Beschwerden über Lärm und Treibstoffemissionen.' },
    location: { provinces: ['Nevşehir'] },
    tags: { pollution: ['air', 'noise'] },
    choices: [
      {
        text: { tr: 'Günlük Balon Sayısını Sınırla', en: 'Cap the Number of Daily Flights', de: 'Zahl der täglichen Flüge begrenzen' },
        effects: { budget: -40, happiness: -10, cleanliness: +10 }
      },
      {
        text: { tr: 'Turizm Gelirine Öncelik Ver', en: 'Prioritize Tourism Revenue', de: 'Tourismuseinnahmen priorisieren' },
        effects: { budget: +80, happiness: +5, cleanliness: -10 }
      }
    ]
  },

  // --- Karadeniz / Black Sea (More) ---
  {
    id: 'blacksea-anchovy-overfishing',
    regionId: 'blacksea',
    seasons: [2, 3],
    title: { tr: 'Hamsi Stoklarında Aşırı Avlanma', en: 'Overfishing the Anchovy Stocks', de: 'Überfischung der Sardellenbestände' },
    description: { tr: 'Balıkçı filoları hamsi stoklarını sürdürülebilir sınırların çok üzerinde avlıyor.', en: 'Fishing fleets are hauling in anchovy stocks well beyond sustainable limits.', de: 'Fischereiflotten fangen Sardellen weit über nachhaltige Grenzen hinaus.' },
    location: { provinces: ['Trabzon', 'Rize', 'Ordu', 'Samsun'], basin: 'Karadeniz' },
    tags: { pollution: ['biodiversity', 'marine'] },
    choices: [
      {
        text: { tr: 'Avlanma Sezonunu Kısalt', en: 'Shorten the Fishing Season', de: 'Fangsaison verkürzen' },
        effects: { budget: -50, happiness: -15, cleanliness: +15 }
      },
      {
        text: { tr: 'Filoları Kısıtlama', en: "Don't Restrict the Fleets", de: 'Flotten nicht einschränken' },
        effects: { budget: +60, happiness: +10, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'blacksea-coal-mine-runoff',
    regionId: 'blacksea',
    title: { tr: 'Zonguldak Kömür Madeni Akıntısı', en: 'Zonguldak Coal Mine Runoff', de: 'Grubenwasser aus dem Kohlebergwerk Zonguldak' },
    description: { tr: 'Eski kömür madenlerinden sızan asitli su kıyı sularını kirletiyor.', en: 'Acidic water leaking from old coal mines is polluting the coastal waters.', de: 'Saures Wasser aus alten Kohlebergwerken verschmutzt die Küstengewässer.' },
    location: { provinces: ['Zonguldak', 'Bartın'] },
    tags: { pollution: ['water', 'marine', 'soil'] },
    choices: [
      {
        text: { tr: 'Arıtma Tesisi Kur', en: 'Build a Treatment Facility', de: 'Aufbereitungsanlage errichten' },
        effects: { budget: -120, happiness: +5, cleanliness: +20 }
      },
      {
        text: { tr: 'İzlemeyle Yetin', en: 'Settle for Monitoring Only', de: 'Nur überwachen' },
        effects: { budget: -10, cleanliness: -10 }
      }
    ]
  },

  // --- Doğu Anadolu / Eastern (More) ---
  {
    id: 'eastern-wolf-livestock',
    regionId: 'eastern',
    title: { tr: 'Kurt Saldırıları ve Hayvancılık', en: 'Wolf Attacks and Livestock', de: 'Wolfsangriffe und Viehzucht' },
    description: { tr: 'Korunan kurt popülasyonu köy sürülerine saldırıyor, çiftçiler tazminat istiyor.', en: 'A protected wolf population is attacking village herds, and farmers are demanding compensation.', de: 'Eine geschützte Wolfspopulation greift Dorfherden an, und Landwirte fordern Entschädigung.' },
    location: { provinces: ['Van', 'Muş', 'Bitlis'] },
    tags: { pollution: ['biodiversity'] },
    choices: [
      {
        text: { tr: 'Çiftçilere Tazminat Öde', en: 'Compensate the Farmers', de: 'Landwirte entschädigen' },
        effects: { budget: -70, happiness: +15 }
      },
      {
        text: { tr: 'Popülasyonu Korumaya Devam Et, Ödeme Yok', en: 'Keep Protecting the Population, No Payouts', de: 'Population weiter schützen, keine Zahlungen' },
        effects: { happiness: -20, cleanliness: +10 }
      }
    ]
  },
  {
    id: 'eastern-euphrates-water-rights',
    regionId: 'eastern',
    title: { tr: 'Fırat\'ta Su Hakkı Anlaşmazlığı', en: 'Water Rights Dispute on the Euphrates', de: 'Streit um Wasserrechte am Euphrat' },
    description: { tr: 'Yukarı havzadaki barajlar aşağı yöndeki çiftçiler için su akışını azaltıyor.', en: 'Upstream dams are reducing water flow for farmers downriver.', de: 'Stauseen im Oberlauf verringern den Wasserfluss für Landwirte flussabwärts.' },
    location: { provinces: ['Elazığ', 'Malatya'], basin: 'Fırat' },
    tags: { pollution: ['water', 'energy'] },
    choices: [
      {
        text: { tr: 'Su Tahsisini Yeniden Müzakere Et', en: 'Renegotiate the Water Allocation', de: 'Wasserverteilung neu verhandeln' },
        effects: { budget: -60, happiness: +15 }
      },
      {
        text: { tr: 'Mevcut Anlaşmayı Koru', en: 'Keep the Current Agreement', de: 'Bestehende Vereinbarung beibehalten' },
        effects: { budget: +20, happiness: -15, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'eastern-snowmelt-flood',
    regionId: 'eastern',
    seasons: [0],
    title: { tr: 'Kar Eridi, Ova Su Altında', en: 'Snowmelt Floods the Plain', de: 'Schneeschmelze flutet die Ebene' },
    description: { tr: "Ani ısınma ve yağmur karı hızla eritti; Karasu taştı, Muş Ovası'nda evler ve tarlalar su altında. Nisan 2017'de de aynısı oldu: Muş'ta köyleri su bastı, Bitlis'te yollar ve köprüler zarar gördü.", en: 'Sudden warmth and rain melted the snow fast. The Karasu burst its banks, and homes and fields on the Muş Plain are under water. The same happened in April 2017: villages flooded in Muş, roads and bridges were damaged in Bitlis.', de: 'Plötzliche Wärme und Regen ließen den Schnee rasch schmelzen. Der Karasu trat über die Ufer, Häuser und Felder in der Muş-Ebene stehen unter Wasser. So war es auch im April 2017: überflutete Dörfer in Muş, beschädigte Straßen und Brücken in Bitlis.' },
    location: { provinces: ['Muş', 'Bitlis'], basin: 'Karasu' },
    tags: { pollution: ['water', 'hazard', 'landuse'], mechanisms: ['snowmelt', 'floodplain-loss'] },
    sources: [
      { label: "Vatan: Hakkari, Bitlis ve Muş'ta selin zararı (Mayıs 2017)", url: 'https://www.gazetevatan.com/yasam/selin-zarari-10-milyon-tlyi-asti-1063042', status: 'partly-verified' },
      { label: "Dölek 2013, Marmara Coğrafya Dergisi: Muş'ta sel ve taşkınların doğal nedenleri", url: 'https://dergipark.org.tr/tr/download/article-file/3361', status: 'verified' },
      { label: 'Türk Coğrafya Dergisi 2025: Karasu ve Murat nehirlerinde menderes değişimi', url: 'https://dergipark.org.tr/tr/download/article-file/4907802', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Nehir Boyunca Set Çek', en: 'Build Levees Along the River', de: 'Deiche am Fluss bauen' },
        effects: { budget: -90, happiness: +15, cleanliness: -5 },
        delayed: [
          {
            inDays: 12,
            effects: { happiness: -15 },
            message: { tr: 'Yağmurda su setlerin arasından hızla aktı, bu kez aşağıdaki köylerde toplandı.', en: 'In heavy rain the water raced between the levees and pooled in the villages downstream.', de: 'Bei Starkregen schoss das Wasser zwischen den Deichen hindurch und sammelte sich in den Dörfern flussabwärts.' }
          }
        ],
        outcome: {
          what: { tr: 'Set çekilen köyler kuru kaldı ve teşekkür etti. Nehir daraldı, akış hızlandı.', en: 'The villages behind the levees stayed dry and were grateful. The river became narrower and faster.', de: 'Die Dörfer hinter den Deichen blieben trocken und waren dankbar. Der Fluss wurde enger und schneller.' },
          why: { tr: 'Set suyu yok etmez, aşağıya yollar. Düz bir kanala sıkışan nehir taşkında yayılamaz; su hızlanır ve alçak yerlerde birikir.', en: 'A levee does not remove water, it sends it on. A river squeezed into a straight channel cannot spread out in a flood; it speeds up and collects on low ground.', de: 'Ein Deich beseitigt das Wasser nicht, er schickt es weiter. Ein in einen geraden Kanal gezwängter Fluss kann sich nicht ausbreiten; er wird schneller und staut sich in Senken.' }
        }
      },
      {
        text: { tr: 'Nehre Eski Yatağını Geri Ver', en: 'Give the River Its Old Bed Back', de: 'Dem Fluss sein altes Bett zurückgeben' },
        effects: { budget: -130, happiness: -5, cleanliness: +20 },
        outcome: {
          what: { tr: 'Eski kıvrımlar yeniden açıldı, yatağa yakın tarlalar için ödeme yapıldı. Tarlasını veren çiftçi söylendi, taşkın suyu köylere varmadan yayıldı.', en: 'The old bends were reopened and owners of fields by the river were paid. Farmers who gave up land grumbled, but the floodwater spread out before reaching the villages.', de: 'Die alten Schleifen wurden wieder geöffnet, Felder am Fluss entschädigt. Bauern, die Land abgaben, murrten, doch das Hochwasser verteilte sich vor den Dörfern.' },
          why: { tr: "Kıvrımlar ve taşkın yatağı suya yayılacak yer verir, hızını keser. Karasu 2008'den sonra düzleştirilince bu yerin büyük kısmı kaybolmuştu.", en: 'Bends and floodplain give water room to spread and slow it down. Much of that room was lost when the Karasu was straightened from 2008 on.', de: 'Schleifen und Auen geben dem Wasser Raum und bremsen es. Viel davon ging verloren, als der Karasu ab 2008 begradigt wurde.' }
        }
      },
      {
        text: { tr: 'Zararı Öde, Yatağa Dokunma', en: 'Pay for the Damage Only', de: 'Nur den Schaden bezahlen' },
        effects: { budget: -50, happiness: +5, cleanliness: -10 },
        outcome: {
          what: { tr: 'Evler onarıldı, çiftçiye ödeme yapıldı. Herkes aynı yere, nehrin kıyısına döndü.', en: 'Homes were repaired and farmers were paid. Everyone went back to the same spot by the river.', de: 'Häuser wurden repariert, Bauern entschädigt. Alle kehrten an dieselbe Stelle am Fluss zurück.' },
          why: { tr: 'Kar her kış birikir, her bahar erir. Bir araştırmaya göre ovanın yarısından fazlasında taşkın yaşanabilir; ödeme bir sonrakini önlemez.', en: 'Snow builds up every winter and melts every spring. One study found that more than half of the plain can flood; compensation does not prevent the next one.', de: 'Schnee sammelt sich jeden Winter und schmilzt jedes Frühjahr. Laut einer Studie kann mehr als die Hälfte der Ebene überflutet werden; Entschädigung verhindert die nächste Flut nicht.' }
        }
      }
    ]
  },
  {
    id: 'eastern-igdir-smoke',
    regionId: 'eastern',
    seasons: [3],
    title: { tr: 'Iğdır Dumanın Altında', en: 'Iğdır Under Smoke', de: 'Iğdır unter Rauch' },
    description: { tr: "Sobalar yandı, Iğdır'ın üstüne duman çöktü. Kent dağlarla çevrili, rüzgar az; kirli hava dağılmıyor. Aralık 2025'te hava kalitesi, endeksin en kötü basamağı olan \"tehlikeli\"ye düştü.", en: 'The stoves are lit and smoke has settled over Iğdır. Mountains surround the city and there is little wind, so the dirty air stays. In December 2025 air quality fell to the worst step of the index, “hazardous”.', de: 'Die Öfen brennen, Rauch liegt über Iğdır. Berge umgeben die Stadt, es weht kaum Wind, die schmutzige Luft bleibt. Im Dezember 2025 fiel die Luftqualität auf die schlechteste Stufe des Index: „gefährlich“.' },
    location: { provinces: ['Iğdır'] },
    tags: { pollution: ['air', 'energy'], mechanisms: ['temperature-inversion'] },
    sources: [
      { label: "TRT Haber: Iğdır'da temiz nefes için mücadele (Aralık 2025)", url: 'https://www.trthaber.com/haber/turkiye/igdirda-temiz-nefes-icin-mucadele-930084.html', status: 'partly-verified' },
      { label: "DHA: Iğdır'da hava kirliliği (Aralık 2025)", url: 'https://www.dha.com.tr/foto-galeri/igdirda-hava-kirliligi-alarm-veriyor-2776913', status: 'partly-verified' },
      { label: "ATMOS 2019: Iğdır'da PM10 kirliliğinin değerlendirilmesi", url: 'https://web.itu.edu.tr/toros/yayinlar/2019/EvaluationOfPM10BehaviourInIgdir.pdf', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: 'Doğal Gaza Geçişe Destek Ver', en: 'Help Homes Switch to Gas', de: 'Umstieg auf Gas fördern' },
        effects: { budget: -130, happiness: +5, cleanliness: +20 },
        outcome: {
          what: { tr: 'Parası yetmeyen evlere kombi verildi, mahalle mahalle sobalar söndü. Altyapısı olmayan sokaklar sırada bekledi.', en: 'Homes that could not afford it were given boilers, and stoves went out street by street. Streets without pipes had to wait.', de: 'Haushalte ohne Geld bekamen Heizkessel, Straße für Straße gingen die Öfen aus. Straßen ohne Leitung mussten warten.' },
          why: { tr: 'Hava yerinde durduğu için birkaç bacanın dumanı bile kentte kalır. Gücü yetmeyen ev ucuz ve kirli yakıta döner; destek olmadan geçiş yarım kalır.', en: 'The air barely moves, so even a few chimneys leave their smoke in the city. Homes that cannot pay go back to cheap, dirty fuel; without support the switch stalls.', de: 'Die Luft steht, darum bleibt selbst der Rauch weniger Schornsteine in der Stadt. Wer nicht zahlen kann, heizt wieder billig und schmutzig; ohne Hilfe stockt der Umstieg.' }
        }
      },
      {
        text: { tr: 'Kalitesiz Kömüre Ceza Kes', en: 'Fine the Sale of Low-Grade Coal', de: 'Minderwertige Kohle bestrafen' },
        effects: { budget: -30, happiness: -15, cleanliness: +10 },
        outcome: {
          what: { tr: 'Depolar denetlendi, ceza yazıldı. Duman biraz seyreldi, başka yakacağı olmayan evler üşüdü.', en: 'Depots were inspected and fines issued. The smoke thinned a little, and homes with no other fuel went cold.', de: 'Lager wurden kontrolliert, Strafen verhängt. Der Rauch wurde etwas dünner, Häuser ohne anderen Brennstoff blieben kalt.' },
          why: { tr: 'Denetim en kirli yakıtı satıştan çeker ama evi ısıtmaz. Yerine bir şey konmazsa aynı kömür geri gelir.', en: 'Inspection takes the dirtiest fuel off the market but does not heat a home. If nothing replaces it, the same coal comes back.', de: 'Kontrollen nehmen den schmutzigsten Brennstoff vom Markt, heizen aber keine Wohnung. Ohne Ersatz kommt dieselbe Kohle zurück.' }
        }
      },
      {
        text: { tr: 'Evlere Bedava Kömür Dağıt', en: 'Hand Out Free Coal', de: 'Kostenlos Kohle verteilen' },
        effects: { budget: -50, happiness: +20, cleanliness: -20 },
        outcome: {
          what: { tr: 'Kimse üşümedi, belediyeye teşekkür yağdı. Duman koyulaştı, kentin karşı mahallesi görünmez oldu.', en: 'Nobody went cold and thanks poured in. The smoke thickened until you could not see across the city.', de: 'Niemand fror, es hagelte Dank. Der Rauch wurde dichter, bis man die andere Seite der Stadt nicht mehr sah.' },
          why: { tr: 'Kışın soğuk hava ovanın dibine çöker, üstündeki ılık hava kapak gibi durur. Buna sıcaklık terselmesi denir: duman yükselemez, yakılan kömürün kiri kentte kalır.', en: 'In winter cold air sinks to the bottom of the plain and warmer air above acts like a lid. This is a temperature inversion: smoke cannot rise, so whatever is burned stays in the city.', de: 'Im Winter sinkt kalte Luft auf den Grund der Ebene, wärmere Luft darüber wirkt wie ein Deckel. Das ist eine Inversion: Der Rauch kann nicht aufsteigen, alles Verbrannte bleibt in der Stadt.' }
        }
      }
    ]
  },

  // --- Güneydoğu Anadolu / Southeastern (More) ---
  {
    id: 'harran-salinity',
    regionId: 'southeastern',
    title: { tr: 'Harran Ovasında Tuzlanma', en: 'Salinisation on the Harran Plain', de: 'Versalzung in der Harran-Ebene' },
    description: { tr: "Harran Ovası 1995'ten beri Atatürk Barajı suyuyla sulanıyor. Drenaj yetersiz kaldığı ve tarlaya fazla su verildiği için taban suyu yükseldi; bir DSİ çalışması 20-25 bin hektarda ciddi taban suyu ve tuzluluk sorunu bildiriyor.", en: 'The Harran Plain has been irrigated with water from the Atatürk Dam since 1995. Drainage did not keep up and fields were over-watered, so the water table rose; a state hydrogeology study reports serious shallow-groundwater and salinity problems on 20,000-25,000 hectares.', de: 'Die Harran-Ebene wird seit 1995 mit Wasser des Atatürk-Staudamms bewässert. Die Dränage hielt nicht Schritt und es wurde zu viel bewässert, der Grundwasserspiegel stieg; eine staatliche Studie meldet auf 20.000-25.000 Hektar ernste Vernässungs- und Versalzungsprobleme.' },
    location: { provinces: ['Şanlıurfa'], basin: 'Fırat' },
    tags: { pollution: ['soil', 'groundwater', 'landuse'], mechanisms: ['salinisation', 'waterlogging'] },
    sources: [
      { label: 'Harran Ovasında sulama sonrası taban suyu ve tuzluluk (JMO/DSİ bildirisi)', url: 'https://www.jmo.org.tr/resimler/ekler/a02387b02ce7de2_ek.pdf', status: 'verified' },
      { label: 'Harran Ovası toprak tuzluluğu ve GAP sulama alanı (TURJAF)', url: 'https://agrifoodscience.com/index.php/TURJAF/article/download/2855/1353/23212', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: 'Drenaj Şebekesini Tamamla', en: 'Complete the Drainage Network', de: 'Dränagenetz fertigstellen' },
        effects: { budget: -140, happiness: +5, cleanliness: +20 },
        outcome: {
          what: { tr: 'Tahliye kanalları ve drenler yapıldı; taban suyu çekildi, tuzlu lekeler yıllar içinde küçüldü.', en: 'Collector channels and field drains went in: the water table dropped and the salt patches shrank over the years.', de: 'Sammler und Dränagen entstanden: Der Grundwasserspiegel sank, die Salzflecken schrumpften über Jahre.' },
          why: { tr: 'Tuz suyla gelir, suyun buharlaştığı yerde kalır. Taban suyu kök bölgesine yaklaştığında tuz yukarı taşınır; drenaj suya çıkış vererek bu taşınmayı tersine çevirir.', en: 'Salt arrives with the water and stays where the water evaporates. Once the water table reaches the root zone the salt is drawn upward; drainage gives the water an exit and reverses that movement.', de: 'Salz kommt mit dem Wasser und bleibt, wo es verdunstet. Erreicht das Grundwasser die Wurzelzone, wird Salz nach oben gezogen; Dränage gibt dem Wasser einen Ausgang und kehrt das um.' }
        }
      },
      {
        text: { tr: 'Sulamaya Aynı Şekilde Devam Et', en: 'Keep Irrigating the Same Way', de: 'Weiter wie bisher bewässern' },
        effects: { budget: +30, happiness: +10, cleanliness: -20 },
        delayed: [
          {
            inDays: 25,
            effects: { cleanliness: -12 },
            message: { tr: 'Harran Ovasında tuzlu lekeler yayıldı; drenaj hâlâ yetersiz.', en: 'Salt patches have spread across the Harran Plain; drainage is still short.', de: 'In der Harran-Ebene breiten sich Salzflecken aus; die Dränage fehlt weiterhin.' }
          }
        ],
        outcome: {
          what: { tr: 'Bu yılın hasadı iyi geçti; tarlaların kenarlarında beyaz tuz lekeleri genişledi.', en: 'This year\'s harvest was good, and the white salt patches at the field edges kept spreading.', de: 'Die diesjährige Ernte war gut, die weißen Salzflecken an den Feldrändern wuchsen weiter.' },
          why: { tr: 'Daha çok su her zaman daha çok ürün demek değildir. Drenajsız ovada fazla su taban suyunu yükseltir ve toprağı tuzlandırır: zarar yavaş birikir, bu yüzden ilk yıllarda görünmez.', en: 'More water does not always mean more crop. On a plain without drainage, excess water raises the water table and salts the soil: the damage accumulates slowly, which is why it is invisible in the early years.', de: 'Mehr Wasser heißt nicht immer mehr Ertrag. Ohne Dränage hebt Überschusswasser den Grundwasserspiegel und versalzt den Boden: Der Schaden häuft sich langsam und bleibt anfangs unsichtbar.' }
        }
      },
      {
        text: { tr: 'Su Kotası ve Tuza Dayanıklı Ürün Deseni', en: 'Water Quota and Salt-Tolerant Crops', de: 'Wasserquote und salztolerante Kulturen' },
        effects: { budget: -60, happiness: -15, cleanliness: +15 },
        outcome: {
          what: { tr: 'Parsel başına su ölçüldü ve pamuk yerine daha az su isteyen ürünler desteklendi; çiftçi gelirinde ilk yıl düşüş oldu.', en: 'Water was metered per parcel and less thirsty crops were funded in place of cotton, with farm incomes dipping in the first year.', de: 'Wasser wurde je Parzelle gemessen und statt Baumwolle genügsamere Kulturen gefördert; im ersten Jahr sanken die Einkommen.' },
          why: { tr: 'Tuzlanmanın motoru tarlaya giren fazla sudur. Girdiyi kısmak hem taban suyunu düşürür hem de drenaj yatırımını küçültür; ürün deseni ise aynı suyla daha fazla gelir elde etmeyi sağlar.', en: 'The engine of salinisation is the excess water entering the field. Cutting the input lowers the water table and shrinks the drainage bill, while the crop mix earns more from the same water.', de: 'Motor der Versalzung ist das Überschusswasser im Feld. Weniger Zufuhr senkt den Grundwasserspiegel und die Dränagekosten, die Fruchtfolge erlöst mehr aus demselben Wasser.' }
        }
      }
    ]
  },
  {
    id: 'southeastern-desertification',
    regionId: 'southeastern',
    title: { tr: 'Otlak Arazisinin Çölleşmesi', en: 'Desertification of Grazing Land', de: 'Wüstenbildung auf Weideland' },
    description: { tr: 'Aşırı otlatma ve azalan yağış geniş otlak alanlarını çorak araziye çeviriyor.', en: 'Overgrazing and declining rainfall are turning vast grazing lands into barren ground.', de: 'Überweidung und abnehmender Niederschlag verwandeln weite Weideflächen in Ödland.' },
    location: { provinces: ['Şanlıurfa', 'Mardin', 'Diyarbakır'] },
    tags: { pollution: ['soil', 'landuse'] },
    choices: [
      {
        text: { tr: 'Otlatmayı Sınırla ve Ağaçlandır', en: 'Limit Grazing and Reforest', de: 'Beweidung begrenzen und aufforsten' },
        effects: { budget: -80, happiness: -10, cleanliness: +20 }
      },
      {
        text: { tr: 'Çobanların Geçimine Karışma', en: "Don't Interfere with Herders' Livelihoods", de: 'Hirten nicht in ihrer Existenz einschränken' },
        effects: { happiness: +10, cleanliness: -15 }
      }
    ]
  },

  // --- North Germany (Nord, More) ---
  {
    id: 'nord-fishing-quota',
    regionId: 'nord',
    title: { tr: 'Kuzey Denizi Balıkçılık Kotası', en: 'North Sea Fishing Quota Cut', de: 'Kürzung der Fangquote in der Nordsee' },
    description: { tr: 'AB balık stoklarını korumak için kotaları kesiyor, yerel balıkçılar geçimlerinin tehdit altında olduğunu söylüyor.', en: 'The EU is cutting quotas to protect fish stocks, and local fishermen say their livelihoods are at risk.', de: 'Die EU kürzt die Quoten zum Schutz der Fischbestände, lokale Fischer sehen ihre Existenz bedroht.' },
    location: { provinces: ['Schleswig-Holstein', 'Niedersachsen'] },
    tags: { pollution: ['marine', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Kotayı Kabul Et', en: 'Accept the Quota Cut', de: 'Quotenkürzung akzeptieren' },
        effects: { budget: -40, happiness: -15, cleanliness: +15 }
      },
      {
        text: { tr: 'Ulusal İstisna İçin Lobi Yap', en: 'Lobby for a National Exemption', de: 'Für nationale Ausnahme lobbyieren' },
        effects: { budget: +30, happiness: +10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'nord-elbe-dredging',
    regionId: 'nord',
    title: { tr: 'Elbe Nehri\'nin Derinleştirilmesi', en: 'Dredging the Elbe for Shipping', de: 'Vertiefung der Elbe für die Schifffahrt' },
    description: { tr: 'Daha büyük konteyner gemilerine izin vermek için Elbe\'nin derinleştirilmesi nehir tabanı ekosistemini bozuyor.', en: 'Deepening the Elbe to allow bigger container ships is disrupting the riverbed ecosystem.', de: 'Die Vertiefung der Elbe für größere Containerschiffe stört das Ökosystem des Flussbetts.' },
    location: { provinces: ['Hamburg'] },
    tags: { pollution: ['water', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Derinleştirmeye Devam Et', en: 'Proceed with the Dredging', de: 'Vertiefung fortsetzen' },
        effects: { budget: +90, happiness: -5, cleanliness: -15 }
      },
      {
        text: { tr: 'Projeyi Askıya Al', en: 'Suspend the Project', de: 'Projekt aussetzen' },
        effects: { budget: -30, happiness: +5, cleanliness: +10 }
      }
    ]
  },

  // --- Ruhr Area (More) ---
  {
    id: 'ruhr-canal-noise',
    regionId: 'ruhrgebiet',
    title: { tr: 'Kanal Mavna Trafiği Gürültüsü', en: 'Canal Barge Traffic Noise', de: 'Lärm durch den Kanal-Frachtverkehr' },
    description: { tr: 'Gece boyunca çalışan mavnalar kanal kenarındaki mahallelerde uykuyu bölüyor.', en: 'Barges running through the night are disturbing sleep in canal-side neighborhoods.', de: 'Nachts fahrende Frachtkähne stören den Schlaf in den Vierteln entlang des Kanals.' },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['noise'] },
    choices: [
      {
        text: { tr: 'Gece Trafiğini Kısıtla', en: 'Restrict Night Traffic', de: 'Nachtverkehr einschränken' },
        effects: { budget: -30, happiness: +15 }
      },
      {
        text: { tr: 'Lojistiği Aksatma', en: "Don't Disrupt Logistics", de: 'Logistik nicht stören' },
        effects: { budget: +40, happiness: -10 }
      }
    ]
  },
  {
    id: 'ruhr-urban-greening',
    regionId: 'ruhrgebiet',
    title: { tr: 'Terk Edilmiş Sanayi Sahalarının Yeşillendirilmesi', en: 'Greening the Derelict Industrial Sites', de: 'Begrünung der stillgelegten Industrieflächen' },
    description: { tr: 'Onlarca terk edilmiş fabrika sahası ya park haline getirilebilir ya da yeniden sanayiye açılabilir.', en: 'Dozens of derelict factory sites could become parks — or be reopened to industry.', de: 'Dutzende verlassene Fabrikgelände könnten zu Parks werden — oder wieder der Industrie geöffnet werden.' },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['landuse'] },
    choices: [
      {
        text: { tr: 'Parklara Dönüştür', en: 'Convert Them into Parks', de: 'In Parks umwandeln' },
        effects: { budget: -70, happiness: +15, cleanliness: +15 }
      },
      {
        text: { tr: 'Sanayiye Yeniden Aç', en: 'Reopen Them to Industry', de: 'Wieder für Industrie öffnen' },
        effects: { budget: +100, happiness: -5, cleanliness: -10 }
      }
    ]
  },

  // --- Rhine-Main (More) ---
  {
    id: 'rheinmain-flood-housing',
    regionId: 'rheinmain',
    title: { tr: 'Taşkın Ovasında Konut Baskısı', en: 'Housing Pressure on the Floodplain', de: 'Wohnungsdruck auf der Flussaue' },
    description: { tr: 'Konut kıtlığı geliştiricileri Ren\'in taşkın ovasına inşaat yapmaya itiyor.', en: "Housing shortages are pushing developers to build on the Rhine's floodplain.", de: 'Wohnungsmangel drängt Bauträger dazu, auf der Flussaue des Rheins zu bauen.' },
    location: { provinces: ['Rheinland-Pfalz', 'Hessen'] },
    tags: { pollution: ['hazard', 'landuse'] },
    choices: [
      {
        text: { tr: 'İnşaatı Yasakla', en: 'Ban Construction There', de: 'Bau dort verbieten' },
        effects: { budget: -20, happiness: -10, cleanliness: +15 }
      },
      {
        text: { tr: 'Sınırlı İnşaata İzin Ver', en: 'Allow Limited Construction', de: 'Begrenzten Bau erlauben' },
        effects: { budget: +100, happiness: +5, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'rheinmain-datacenter-cooling',
    regionId: 'rheinmain',
    title: { tr: 'Veri Merkezlerinin Su Talebi', en: "Data Centers' Water Demand", de: 'Wasserbedarf der Rechenzentren' },
    description: { tr: 'Frankfurt\'un devasa veri merkezleri soğutma için yerel su kaynaklarından büyük miktarda su çekiyor.', en: "Frankfurt's massive data centers are drawing huge amounts of water from local supplies for cooling.", de: 'Frankfurts riesige Rechenzentren entnehmen für die Kühlung große Mengen Wasser aus lokalen Quellen.' },
    location: { provinces: ['Hessen'] },
    tags: { pollution: ['water', 'energy'] },
    choices: [
      {
        text: { tr: 'Su Çekimini Sınırla', en: 'Cap Their Water Usage', de: 'Wasserverbrauch begrenzen' },
        effects: { budget: -50, cleanliness: +15 }
      },
      {
        text: { tr: 'Sektörü Büyütmeye Devam Et', en: 'Keep Growing the Sector', de: 'Sektor weiter wachsen lassen' },
        effects: { budget: +90, cleanliness: -15 }
      }
    ]
  },

  // --- Bavaria (More) ---
  {
    id: 'bayern-urban-heat-munich',
    regionId: 'bayern',
    seasons: [1],
    title: { tr: 'Münih\'te Kentsel Isı Adası', en: 'Urban Heat Island in Munich', de: 'Städtische Wärmeinsel in München' },
    description: { tr: 'Beton yüzeyler yaz sıcaklarını yükseltiyor, halk daha fazla gölgeli park istiyor.', en: 'Concrete surfaces are pushing up summer temperatures, and residents want more shaded parks.', de: 'Betonflächen treiben die Sommertemperaturen in die Höhe, die Bevölkerung fordert mehr schattige Parks.' },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Yeni Şehir Parkları Aç', en: 'Open New City Parks', de: 'Neue Stadtparks anlegen' },
        effects: { budget: -80, happiness: +15, cleanliness: +10 }
      },
      {
        text: { tr: 'Mevcut Planlamaya Devam Et', en: 'Stick with Current Planning', de: 'Bei bisheriger Planung bleiben' },
        effects: { budget: +10, happiness: -10 }
      }
    ]
  },
  {
    id: 'bayern-auto-supply-chain',
    regionId: 'bayern',
    title: { tr: 'Otomotiv Tedarik Zincirinin Emisyonları', en: "The Auto Supply Chain's Emissions", de: 'Die Emissionen der Automobil-Zulieferkette' },
    description: { tr: 'Bir otomobil devinin yerel tedarikçileri emisyon standartlarını karşılamakta zorlanıyor.', en: "A car giant's local suppliers are struggling to meet emissions standards.", de: 'Lokale Zulieferer eines Autoriesen haben Mühe, die Emissionsstandards zu erfüllen.' },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Tedarikçilere Geçiş Süresi Tanı', en: 'Give Suppliers a Transition Period', de: 'Zulieferern eine Übergangsfrist gewähren' },
        effects: { budget: -50, happiness: +10, cleanliness: +5 }
      },
      {
        text: { tr: 'Standartları Anında Uygula', en: 'Enforce Standards Immediately', de: 'Standards sofort durchsetzen' },
        effects: { budget: -20, happiness: -15, cleanliness: +20 }
      }
    ]
  },

  // --- Baden-Württemberg (More) ---
  {
    id: 'bw-lake-constance-quality',
    regionId: 'badenwuerttemberg',
    title: { tr: 'Constance Gölü\'nde Su Kalitesi', en: 'Water Quality in Lake Constance', de: 'Wasserqualität im Bodensee' },
    description: { tr: 'Tarımsal akış ve tekne trafiği içme suyu kaynağı olan gölü tehdit ediyor.', en: 'Agricultural runoff and boat traffic are threatening the lake that serves as a drinking water source.', de: 'Landwirtschaftliche Abflüsse und Bootsverkehr bedrohen den See, der als Trinkwasserquelle dient.' },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Tekne Trafiğini Sınırla', en: 'Restrict Boat Traffic', de: 'Bootsverkehr einschränken' },
        effects: { budget: -30, happiness: -10, cleanliness: +15 }
      },
      {
        text: { tr: 'Turizme Öncelik Ver', en: 'Prioritize Tourism', de: 'Tourismus priorisieren' },
        effects: { budget: +60, happiness: +10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'bw-neckar-discharge',
    regionId: 'badenwuerttemberg',
    title: { tr: 'Neckar Nehri\'nde Sanayi Deşarjı', en: 'Industrial Discharge in the Neckar', de: 'Industrielle Einleitungen in den Neckar' },
    description: { tr: 'Bir kimya tesisi soğutma suyunu Neckar\'a normalden sıcak deşarj ediyor, balık ölümlerine yol açıyor.', en: 'A chemical plant is discharging cooling water into the Neckar hotter than normal, causing fish kills.', de: 'Eine Chemiefabrik leitet ihr Kühlwasser wärmer als üblich in den Neckar, was Fischsterben verursacht.' },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Deşarj Sıcaklığını Sınırla', en: 'Cap the Discharge Temperature', de: 'Einleitungstemperatur begrenzen' },
        effects: { budget: -60, happiness: +5, cleanliness: +20 }
      },
      {
        text: { tr: 'Tesisi Uyar, Devam Etsin', en: 'Warn the Plant, Let It Continue', de: 'Fabrik verwarnen, weiterlaufen lassen' },
        effects: { budget: +30, cleanliness: -15 }
      }
    ]
  },

  // --- Eastern Germany (Ost, More) ---
  {
    id: 'ost-wind-nimby',
    regionId: 'ost',
    title: { tr: 'Brandenburg\'da Rüzgar Türbini Direnişi', en: 'Wind Turbine Resistance in Brandenburg', de: 'Widerstand gegen Windräder in Brandenburg' },
    description: { tr: 'Köylüler yeni rüzgar türbinlerinin manzarayı ve mülk değerlerini bozacağını söyleyerek karşı çıkıyor.', en: 'Villagers are opposing new wind turbines, saying they will ruin the view and property values.', de: 'Dorfbewohner lehnen neue Windräder ab und befürchten, sie würden die Aussicht und Immobilienwerte beeinträchtigen.' },
    location: { provinces: ['Brandenburg'] },
    tags: { pollution: ['energy', 'landuse'] },
    choices: [
      {
        text: { tr: 'Türbinlerin İnşasına Devam Et', en: 'Proceed with the Turbines', de: 'Windräder trotzdem bauen' },
        effects: { budget: +70, happiness: -15, cleanliness: +20 }
      },
      {
        text: { tr: 'Köylülerin İsteğine Uy, İptal Et', en: 'Bow to Villagers, Cancel It', de: 'Dorfbewohnern nachgeben, absagen' },
        effects: { budget: -20, happiness: +15, cleanliness: -5 }
      }
    ]
  },
  {
    id: 'ost-sandstone-tourism',
    regionId: 'ost',
    title: { tr: 'Elbe Kumtaşları\'nda Turizm Baskısı', en: 'Tourism Pressure in the Elbe Sandstone Mountains', de: 'Tourismusdruck im Elbsandsteingebirge' },
    description: { tr: 'Artan yürüyüşçü sayısı hassas kaya oluşumlarını ve patikaları aşındırıyor.', en: 'A growing number of hikers is eroding the fragile rock formations and trails.', de: 'Eine wachsende Zahl an Wanderern erodiert die empfindlichen Felsformationen und Wege.' },
    location: { provinces: ['Sachsen'] },
    tags: { pollution: ['landuse', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Ziyaretçi Sayısını Sınırla', en: 'Limit Visitor Numbers', de: 'Besucherzahl begrenzen' },
        effects: { budget: -20, happiness: -10, cleanliness: +15 }
      },
      {
        text: { tr: 'Turizmi Sınırlama', en: "Don't Limit Tourism", de: 'Tourismus nicht einschränken' },
        effects: { budget: +50, happiness: +10, cleanliness: -10 }
      }
    ]
  },

  // --- Scotland (More) ---
  {
    id: 'scotland-oil-decommissioning',
    regionId: 'scotland',
    title: { tr: 'Kuzey Denizi Petrol Platformlarının Sökümü', en: 'North Sea Oil Rig Decommissioning', de: 'Rückbau der Nordsee-Ölplattformen' },
    description: { tr: 'Eski petrol platformlarının sökümü pahalı ama bırakılmaları deniz kirliliği riski taşıyor.', en: 'Decommissioning old oil rigs is expensive, but leaving them risks marine pollution.', de: 'Der Rückbau alter Ölplattformen ist teuer, doch sie stehenzulassen birgt das Risiko der Meeresverschmutzung.' },
    location: { provinces: ['Aberdeen', 'Aberdeenshire'] },
    tags: { pollution: ['marine', 'waste'] },
    choices: [
      {
        text: { tr: 'Tam Sökümü Finanse Et', en: 'Fund Full Decommissioning', de: 'Vollständigen Rückbau finanzieren' },
        effects: { budget: -160, happiness: +10, cleanliness: +20 }
      },
      {
        text: { tr: 'Platformları Yerinde Bırak', en: 'Leave the Rigs in Place', de: 'Plattformen an Ort und Stelle belassen' },
        effects: { budget: +40, happiness: -10, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'scotland-peatland-restoration',
    regionId: 'scotland',
    title: { tr: 'Turbalık Restorasyonu', en: 'Peatland Restoration', de: 'Wiederherstellung der Moorlandschaften' },
    description: { tr: 'Bozulmuş turbalıkların restorasyonu karbon kredisi geliri sağlar ama koyun çiftçilerinin arazisini azaltır.', en: "Restoring degraded peatlands would earn carbon-credit revenue but shrink sheep farmers' land.", de: 'Die Wiederherstellung geschädigter Moore würde Einnahmen aus CO2-Zertifikaten bringen, aber das Land der Schafzüchter verkleinern.' },
    location: { provinces: ['Highland'] },
    tags: { pollution: ['landuse', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Restorasyon Programını Başlat', en: 'Launch the Restoration Program', de: 'Wiederherstellungsprogramm starten' },
        effects: { budget: +40, happiness: -10, cleanliness: +20 }
      },
      {
        text: { tr: 'Çiftçi Arazisini Koru', en: "Protect the Farmers' Land", de: 'Land der Landwirte schützen' },
        effects: { budget: -10, happiness: +10, cleanliness: -5 }
      }
    ]
  },

  // --- Northern England (More) ---
  {
    id: 'ne-bus-fleet-emissions',
    regionId: 'northern-england',
    title: { tr: 'Otobüs Filosu Emisyonları', en: 'The Bus Fleet Emissions', de: 'Die Emissionen der Busflotte' },
    description: { tr: 'Şehrin dizel otobüs filosu hava kalitesi hedeflerine ulaşmayı engelliyor.', en: "The city's diesel bus fleet is blocking progress toward air-quality targets.", de: 'Die Dieselbusflotte der Stadt verhindert Fortschritte bei den Luftqualitätszielen.' },
    location: { provinces: ['Manchester', 'Leeds', 'Sheffield'] },
    tags: { pollution: ['air'] },
    choices: [
      {
        text: { tr: 'Elektrikli Otobüslere Geç', en: 'Switch to Electric Buses', de: 'Auf Elektrobusse umsteigen' },
        effects: { budget: -130, happiness: +10, cleanliness: +20 }
      },
      {
        text: { tr: 'Filoyu Olduğu Gibi Kullanmaya Devam Et', en: 'Keep Running the Fleet As Is', de: 'Flotte unverändert weiterbetreiben' },
        effects: { budget: +20, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'ne-moorland-wildfire',
    regionId: 'northern-england',
    seasons: [1],
    title: { tr: 'Bozkırda Yangın Riski', en: 'Wildfire Risk on the Moors', de: 'Waldbrandgefahr im Moorland' },
    description: { tr: 'Kurak bir yaz, Pennine bozkırlarında yangın riskini artırıyor ve turba yataklarını tehdit ediyor.', en: 'A dry summer is raising wildfire risk on the Pennine moors, threatening peat deposits.', de: 'Ein trockener Sommer erhöht die Waldbrandgefahr in den Pennine-Mooren und bedroht die Torfvorkommen.' },
    location: { provinces: ['Oldham', 'Rochdale', 'Calderdale'] },
    tags: { pollution: ['hazard'] },
    choices: [
      {
        text: { tr: 'Yangın Devriyelerini Artır', en: 'Increase Fire Patrols', de: 'Feuerwachen verstärken' },
        effects: { budget: -50, happiness: +5, cleanliness: +10 }
      },
      {
        text: { tr: 'Riski Göz Ardı Et', en: 'Ignore the Risk', de: 'Risiko ignorieren' },
        effects: { happiness: -15, cleanliness: -15 }
      }
    ]
  },

  // --- Midlands (More) ---
  {
    id: 'midlands-hs2-disruption',
    regionId: 'midlands',
    title: { tr: 'Yüksek Hızlı Tren İnşaatının Bozduğu Doğa', en: 'High-Speed Rail Construction Disruption', de: 'Störungen durch den Hochgeschwindigkeitsbahnbau' },
    description: { tr: 'Yeni yüksek hızlı demiryolu hattının inşaatı eski ormanlık alanları kesip geçiyor.', en: 'Construction of the new high-speed rail line is cutting through ancient woodland.', de: 'Der Bau der neuen Hochgeschwindigkeitsstrecke durchschneidet alten Waldbestand.' },
    location: { provinces: ['Warwickshire', 'Northamptonshire'] },
    tags: { pollution: ['biodiversity', 'landuse'] },
    choices: [
      {
        text: { tr: 'Güzergahı Değiştir (Ekstra Maliyet)', en: 'Reroute It (Extra Cost)', de: 'Streckenverlauf ändern (Mehrkosten)' },
        effects: { budget: -100, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Mevcut Güzergaha Devam Et', en: 'Proceed with the Current Route', de: 'Bei aktueller Streckenführung bleiben' },
        effects: { budget: +50, happiness: -10, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'midlands-tree-canopy-loss',
    regionId: 'midlands',
    title: { tr: 'Kentsel Ağaç Örtüsü Kaybı', en: 'Urban Tree Canopy Loss', de: 'Verlust der städtischen Baumkronen' },
    description: { tr: 'Yol genişletme çalışmaları Birmingham\'ın cadde ağaçlarının çoğunu kesiyor.', en: "Road-widening works are felling much of Birmingham's street tree canopy.", de: 'Straßenausbauarbeiten fällen einen Großteil von Birminghams Straßenbäumen.' },
    location: { provinces: ['Birmingham'] },
    tags: { pollution: ['biodiversity'] },
    choices: [
      {
        text: { tr: 'Yerine Yeni Ağaç Dik', en: 'Replant to Compensate', de: 'Zum Ausgleich neu bepflanzen' },
        effects: { budget: -40, happiness: +10, cleanliness: +10 }
      },
      {
        text: { tr: 'Yol Genişletmesine Öncelik Ver', en: 'Prioritize the Road Widening', de: 'Straßenausbau priorisieren' },
        effects: { budget: +60, happiness: -10, cleanliness: -10 }
      }
    ]
  },

  // --- Wales (More) ---
  {
    id: 'wales-cardiff-bay-barrage',
    regionId: 'wales',
    title: { tr: 'Cardiff Körfezi Bariyeri ve Vahşi Yaşam', en: 'The Cardiff Bay Barrage and Wildlife', de: 'Die Cardiff-Bay-Sperre und die Tierwelt' },
    description: { tr: 'Körfez bariyeri tatlı su gölünü korur ama göçmen kuşların beslenme alanlarını ortadan kaldırdı.', en: 'The bay barrage preserves a freshwater lagoon but has eliminated feeding grounds for migratory birds.', de: 'Die Buchtsperre erhält eine Süßwasserlagune, hat aber die Nahrungsgründe für Zugvögel zerstört.' },
    location: { provinces: ['Cardiff'] },
    tags: { pollution: ['biodiversity', 'water'] },
    choices: [
      {
        text: { tr: 'Alternatif Habitat Oluştur', en: 'Create an Alternative Habitat', de: 'Alternativen Lebensraum schaffen' },
        effects: { budget: -70, happiness: +5, cleanliness: +15 }
      },
      {
        text: { tr: 'Bariyeri Olduğu Gibi Bırak', en: 'Leave the Barrage As Is', de: 'Sperre unverändert lassen' },
        effects: { budget: +30, happiness: +5, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'wales-offshore-wind-fishing',
    regionId: 'wales',
    title: { tr: 'Kıyı Rüzgar Çiftliği ve Balıkçılık Anlaşmazlığı', en: 'Offshore Wind Farm vs. Fishing Grounds', de: 'Offshore-Windpark gegen Fanggründe' },
    description: { tr: 'Galler kıyısına önerilen bir rüzgar çiftliği balıkçı teknelerinin geleneksel avlanma alanlarını kapatacak.', en: 'A proposed wind farm off the Welsh coast would close off traditional fishing grounds for local boats.', de: 'Ein geplanter Windpark vor der walisischen Küste würde traditionelle Fanggründe für örtliche Boote sperren.' },
    location: { provinces: ['Pembrokeshire', 'Swansea'] },
    tags: { pollution: ['energy', 'marine'] },
    choices: [
      {
        text: { tr: 'Rüzgar Çiftliğini Onayla', en: 'Approve the Wind Farm', de: 'Windpark genehmigen' },
        effects: { budget: +80, happiness: -15, cleanliness: +20 }
      },
      {
        text: { tr: 'Balıkçı Bölgelerini Koru', en: 'Protect the Fishing Grounds', de: 'Fanggründe schützen' },
        effects: { budget: -20, happiness: +15, cleanliness: -5 }
      }
    ]
  },

  // --- Southern England (More) ---
  {
    id: 'se-new-forest-roads',
    regionId: 'southern-england',
    title: { tr: 'New Forest\'ta Yol Genişletmesi', en: 'Road Widening Through the New Forest', de: 'Straßenausbau durch den New Forest' },
    description: { tr: 'Trafik sıkışıklığını azaltmak için önerilen bir yol genişletmesi eski koruluk alanını kesecek.', en: 'A proposed road widening to ease congestion would cut through ancient woodland.', de: 'Ein geplanter Straßenausbau zur Entlastung des Verkehrs würde durch alten Waldbestand führen.' },
    location: { provinces: ['Hampshire'] },
    tags: { pollution: ['landuse', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Ormanı Koru, Genişletmeyi İptal Et', en: 'Protect the Forest, Cancel the Widening', de: 'Wald schützen, Ausbau absagen' },
        effects: { budget: -30, happiness: +10, cleanliness: +15 }
      },
      {
        text: { tr: 'Genişletmeye Devam Et', en: 'Proceed with the Widening', de: 'Ausbau fortsetzen' },
        effects: { budget: +70, happiness: -10, cleanliness: -15 }
      }
    ]
  },
  {
    id: 'se-chalk-stream-abstraction',
    regionId: 'southern-england',
    title: { tr: 'Tebeşir Derelerinden Aşırı Su Çekimi', en: 'Overabstraction from the Chalk Streams', de: 'Übermäßige Wasserentnahme aus den Kalkbächen' },
    description: { tr: 'Su şirketlerinin nadir tebeşir derelerinden çektiği su seviyeleri tehlikeli derecede düşürüyor.', en: "Water companies' abstraction from the rare chalk streams is dropping levels to dangerous lows.", de: 'Die Wasserentnahme der Versorger aus den seltenen Kalkbächen senkt die Pegel auf gefährlich niedrige Werte.' },
    location: { provinces: ['Hampshire', 'Hertfordshire'] },
    tags: { pollution: ['water'] },
    choices: [
      {
        text: { tr: 'Su Çekimini Sınırla', en: 'Limit the Abstraction', de: 'Wasserentnahme begrenzen' },
        effects: { budget: -60, happiness: -5, cleanliness: +20 }
      },
      {
        text: { tr: 'Su Şirketlerine Karışma', en: "Don't Interfere with Water Companies", de: 'Wasserversorger nicht einschränken' },
        effects: { budget: +40, cleanliness: -15 }
      }
    ]
  },

  // --- Northern Ireland (More) ---
  {
    id: 'ni-peatbog-turf-cutting',
    regionId: 'northern-ireland',
    title: { tr: 'Turba Bataklığı Kesim Anlaşmazlığı', en: 'Peat Bog Turf-Cutting Dispute', de: 'Streit ums Torfstechen im Moor' },
    description: { tr: 'Geleneksel turba kesimi yakıt sağlıyor ama korunan bataklık habitatını yok ediyor.', en: 'Traditional turf-cutting provides fuel but is destroying protected bog habitat.', de: 'Traditionelles Torfstechen liefert Brennstoff, zerstört aber geschütztes Moorhabitat.' },
    location: { provinces: ['Fermanagh', 'Omagh'] },
    tags: { pollution: ['landuse', 'biodiversity'] },
    choices: [
      {
        text: { tr: 'Kesimi Yasakla', en: 'Ban the Turf-Cutting', de: 'Torfstechen verbieten' },
        effects: { budget: -20, happiness: -15, cleanliness: +20 }
      },
      {
        text: { tr: 'Geleneği Koru', en: 'Preserve the Tradition', de: 'Tradition bewahren' },
        effects: { budget: +10, happiness: +10, cleanliness: -10 }
      }
    ]
  },
  {
    id: 'ni-antrim-wind-land-dispute',
    regionId: 'northern-ireland',
    title: { tr: 'Antrim\'de Rüzgar Çiftliği Arazi Anlaşmazlığı', en: 'Wind Farm Land Dispute in Antrim', de: 'Landstreit um Windpark in Antrim' },
    description: { tr: 'Bir çiftlik arazisi üzerine kurulacak rüzgar türbinleri komşu araziler için tazminat anlaşmazlığına yol açtı.', en: 'Wind turbines planned for a farm have sparked a compensation dispute with neighboring landowners.', de: 'Geplante Windräder auf einem Bauernhof haben einen Entschädigungsstreit mit benachbarten Landbesitzern ausgelöst.' },
    location: { provinces: ['Antrim', 'Ballymena'] },
    tags: { pollution: ['energy', 'landuse'] },
    choices: [
      {
        text: { tr: 'Komşulara Tazminat Öde', en: 'Compensate the Neighbors', de: 'Nachbarn entschädigen' },
        effects: { budget: -50, happiness: +15, cleanliness: +10 }
      },
      {
        text: { tr: 'Türbinlere İzin Ver, Anlaşmazlığı Yoksay', en: 'Approve the Turbines, Ignore the Dispute', de: 'Windräder genehmigen, Streit ignorieren' },
        effects: { budget: +60, happiness: -10, cleanliness: +15 }
      }
    ]
  },
  // --- Kara Holding: only drawn once the holding has grown on dirty deals ---
  {
    id: 'kara-holding-discharge',
    title: { tr: 'Kara Holding Tesisinden Deşarj', en: 'Discharge from the Kara Holding Plant', de: 'Einleitung aus dem Werk von Kara Holding' },
    description: { tr: 'Kara Holding\'in yeni tesisinin arkasındaki kanaldan köpüklü, renkli su akıyor. Şirket "izinlerimiz tam" diyor ve bölgeye yeni bir yatırım sözü veriyor.', en: 'Foamy, coloured water is running from the channel behind Kara Holding\'s new plant. The company says "our permits are in order" and promises the region a new investment.', de: 'Aus dem Kanal hinter dem neuen Werk von Kara Holding fließt schäumendes, verfärbtes Wasser. Die Firma sagt „unsere Genehmigungen sind vollständig“ und verspricht der Region eine neue Investition.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['water'] },
    sources: [
      { label: 'Nature Reviews Earth & Environment: tekstil boyalarının çevreye etkisi', url: 'https://www.nature.com/articles/s43017-023-00489-8', status: 'partly-verified' }
    ],
    requiresHolding: 2,
    choices: [
      {
        text: { tr: 'Bağımsız Numune Aldır ve Ceza Kes', en: 'Order Independent Samples and Fine Them', de: 'Unabhängige Proben nehmen und Strafe verhängen' },
        effects: { budget: -60, happiness: +5, cleanliness: +15 },
        outcome: {
          what: { tr: 'Numune, şirketin raporuyla uyuşmadı. Ceza kesildi, kanaldaki su berraklaştı.', en: 'The sample did not match the company’s own report. A fine was issued and the water in the channel cleared.', de: 'Die Probe passte nicht zum Bericht der Firma. Es gab eine Strafe, und das Wasser im Kanal wurde klar.' },
          why: { tr: 'İzin belgesi kâğıt üzerindeki sınırı gösterir, sudaki gerçeği ölçüm gösterir. Ölçümü kirletenin kendisi yaparsa bunu kimse karşılaştıramaz.', en: 'A permit shows the limit on paper; only a measurement shows what is in the water. If the polluter does the measuring, nobody can compare the two.', de: 'Eine Genehmigung zeigt den Grenzwert auf dem Papier, erst eine Messung zeigt, was im Wasser ist. Misst der Verschmutzer selbst, kann niemand beides vergleichen.' }
        }
      },
      {
        text: { tr: 'Yatırım Sözünü Kabul Et (Rüşvet)', en: 'Accept the Investment Promise (Bribe)', de: 'Das Investitionsversprechen annehmen (Bestechung)' },
        bribe: true,
        effects: { budget: +90, happiness: -5, cleanliness: -12 },
        delayed: [
          {
            inDays: 4,
            effects: { cleanliness: -10, happiness: -5 },
            message: { tr: 'Kanalın aktığı derede ölü balıklar kıyıya vurdu.', en: 'Dead fish washed up along the stream the channel runs into.', de: 'In dem Bach, in den der Kanal mündet, wurden tote Fische angespült.' }
          }
        ],
        outcome: {
          what: { tr: 'Yatırım sözü manşet oldu, kanal akmaya devam etti. Köpük dereye ulaştı.', en: 'The promised investment made the headlines, and the channel kept running. The foam reached the stream.', de: 'Die versprochene Investition machte Schlagzeilen, der Kanal floss weiter. Der Schaum erreichte den Bach.' },
          why: { tr: 'Renkli atık su ışığı keser. Suyun içindeki bitkiler daha az oksijen üretir ve bütün besin zinciri zarar görür.', en: 'Coloured wastewater blocks the light. Plants in the water make less oxygen and the whole food chain suffers.', de: 'Gefärbtes Abwasser hält das Licht ab. Die Pflanzen im Wasser bilden weniger Sauerstoff, und die ganze Nahrungskette leidet.' }
        }
      }
    ]
  },
  {
    id: 'kara-holding-coast',
    coast: true,
    title: { tr: 'Kara Holding Sahile Göz Dikti', en: 'Kara Holding Eyes the Coast', de: 'Kara Holding hat es auf die Küste abgesehen' },
    description: { tr: 'Kara Holding, halka açık sahil şeridine "lüks tesis ve liman" kurmak istiyor. İmar değişikliği için sizden tek bir imza bekliyor.', en: 'Kara Holding wants to build a "luxury resort and harbour" on the public shoreline. It needs just one signature from you to rezone the land.', de: 'Kara Holding will auf dem öffentlichen Uferstreifen ein „Luxusresort mit Hafen“ bauen. Für die Umwidmung fehlt nur Ihre Unterschrift.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['marine'] },
    sources: [
      { label: 'Barselona Sözleşmesi, Kıyı Yönetimi Protokolü, madde 8: 100 metrelik kıyı şeridi', url: 'https://www.boe.es/doue/2009/034/L00017-00028.pdf', status: 'partly-verified' },
      { label: 'Coastal Wiki: liman ve mendireklerin yol açtığı kıyı aşınması', url: 'https://www.marinespecies.org/traits/wiki/Typical_examples_of_structural_erosion', status: 'partly-verified' }
    ],
    requiresHolding: 4,
    choices: [
      {
        text: { tr: 'Sahili Kamu Alanı Olarak Koru', en: 'Protect the Shore as Public Land', de: 'Das Ufer als öffentliches Gelände schützen' },
        effects: { budget: -40, happiness: +10, cleanliness: +10 },
        outcome: {
          what: { tr: 'Sahil herkese açık kaldı. Holding avukatlarını gönderdi, siz imza atmadınız.', en: 'The shore stayed open to everyone. The holding sent its lawyers and you did not sign.', de: 'Das Ufer blieb für alle offen. Die Holding schickte ihre Anwälte, Sie unterschrieben nicht.' },
          why: { tr: 'Kumsal fırtınada dalgayı yavaşlatan doğal bir tampondur. Akdeniz ülkelerinin kıyı protokolü bu yüzden yapılaşmaya kapalı, en az 100 metrelik bir şerit öngörür.', en: 'A beach is a natural buffer that slows the waves in a storm. That is why the Mediterranean coastal protocol calls for a strip of at least 100 metres kept free of building.', de: 'Ein Strand ist ein natürlicher Puffer, der bei Sturm die Wellen bremst. Das Küstenprotokoll der Mittelmeerländer sieht deshalb einen mindestens 100 Meter breiten Streifen ohne Bebauung vor.' }
        }
      },
      {
        text: { tr: 'İmzayı At (Rüşvet)', en: 'Sign It (Bribe)', de: 'Unterschreiben (Bestechung)' },
        bribe: true,
        effects: { budget: +150, happiness: -15, cleanliness: -15 },
        delayed: [
          {
            inDays: 5,
            effects: { cleanliness: -12, happiness: -8 },
            message: { tr: 'Sahile beton döküldü; kumsalın yarısı kapandı.', en: 'Concrete was poured on the shore; half the beach is gone.', de: 'Am Ufer wurde Beton gegossen; der halbe Strand ist weg.' }
          }
        ],
        outcome: {
          what: { tr: 'İmza atıldı ve iş makineleri geldi. Halk, yıllardır girdiği denize çitin arkasından baktı.', en: 'You signed and the machines arrived. People looked through a fence at the sea they had swum in for years.', de: 'Sie unterschrieben, und die Bagger kamen. Die Menschen sahen durch einen Zaun auf das Meer, in dem sie jahrelang geschwommen waren.' },
          why: { tr: 'Kum kıyı boyunca hareket eder. Mendirek bu hareketi keser: bir yanda kum birikir, öbür yanda kumsal aşınır. Zarar tesisin sınırında kalmaz.', en: 'Sand travels along the coast. A breakwater cuts that flow: sand piles up on one side and the beach wears away on the other. The damage does not stop at the resort’s fence.', de: 'Sand wandert die Küste entlang. Eine Mole unterbricht das: Auf der einen Seite sammelt er sich, auf der anderen schwindet der Strand. Der Schaden endet nicht am Zaun der Anlage.' }
        }
      }
    ]
  },
  {
    id: 'kara-holding-forest',
    coast: false,
    title: { tr: 'Kara Holding Ormana Göz Dikti', en: 'Kara Holding Eyes the Forest', de: 'Kara Holding hat es auf den Wald abgesehen' },
    description: { tr: 'Kara Holding, şehrin yanındaki kamu ormanına "doğa içinde rezidans" kurmak istiyor. Orman sınırının değişmesi için sizden tek bir imza bekliyor.', en: 'Kara Holding wants to build "residences in nature" in the public forest beside the city. It needs just one signature from you to redraw the forest boundary.', de: 'Kara Holding will im öffentlichen Wald neben der Stadt „Residenzen in der Natur“ bauen. Um die Waldgrenze zu verschieben, fehlt nur Ihre Unterschrift.' },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['landuse', 'biodiversity'] },
    sources: [
      { label: 'FAO: Dünya Ormanlarının Durumu 2020, ormanlar, biyoçeşitlilik ve insan', url: 'https://www.fao.org/state-of-forests/2020/en/', status: 'partly-verified' }
    ],
    requiresHolding: 4,
    choices: [
      {
        text: { tr: 'Ormanı Kamu Malı Olarak Koru', en: 'Keep the Forest Public', de: 'Den Wald öffentlich halten' },
        effects: { budget: -40, happiness: +10, cleanliness: +10 },
        outcome: {
          what: { tr: 'Orman herkese açık kaldı. Holding avukatlarını gönderdi, siz imza atmadınız.', en: 'The forest stayed open to everyone. The holding sent its lawyers and you did not sign.', de: 'Der Wald blieb für alle offen. Die Holding schickte ihre Anwälte, Sie unterschrieben nicht.' },
          why: { tr: 'Kökler toprağı tutar, yağmuru yavaşlatır ve yeraltına geçirir. Şehrin kenarındaki orman, aşağıdaki mahalleyi selden koruyan sessiz bir yapıdır.', en: 'Roots hold the soil, slow the rain and let it sink into the ground. The forest at a city’s edge quietly keeps floods away from the streets below.', de: 'Wurzeln halten den Boden, bremsen den Regen und lassen ihn versickern. Der Wald am Stadtrand schützt still die Straßen darunter vor Hochwasser.' }
        }
      },
      {
        text: { tr: 'İmzayı At (Rüşvet)', en: 'Sign It (Bribe)', de: 'Unterschreiben (Bestechung)' },
        bribe: true,
        effects: { budget: +150, happiness: -15, cleanliness: -15 },
        delayed: [
          {
            inDays: 5,
            effects: { cleanliness: -12, happiness: -8 },
            message: { tr: 'Ormanın yarısı kesildi; ilk sağanakta çamur mahalleye indi.', en: 'Half the forest was felled; the first downpour washed mud into the streets.', de: 'Der halbe Wald wurde gefällt; der erste Wolkenbruch spülte Schlamm in die Straßen.' }
          }
        ],
        outcome: {
          what: { tr: 'İmza atıldı ve iş makineleri geldi. Halk, yıllardır yürüdüğü patikanın başında bir güvenlik kulübesi buldu.', en: 'You signed and the machines arrived. People found a guard hut at the start of the path they had walked for years.', de: 'Sie unterschrieben, und die Bagger kamen. Am Anfang des Weges, den die Menschen jahrelang gegangen waren, stand nun ein Wachhäuschen.' },
          why: { tr: 'Ağaç kesilince toprak çıplak kalır, yağmur yüzeyden akar ve toprağı da götürür. Fidan dikmek bunu on yıllarca telafi etmez.', en: 'Once the trees are gone the soil lies bare, and rain runs off the surface and takes it along. Planting saplings does not make up for that for decades.', de: 'Sind die Bäume weg, liegt der Boden bloß, der Regen fließt oberflächlich ab und nimmt ihn mit. Neue Setzlinge gleichen das jahrzehntelang nicht aus.' }
        }
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Sequels (`follows`): a decision has a next chapter instead of the same
  // crisis coming back. Each one opens only after the choice it is about.
  // ---------------------------------------------------------------------------
  {
    id: 'plastic-bag-smuggling',
    follows: { eventId: 'plastic-ban', choices: [0], afterDays: 3 },
    title: { tr: "Pazarda Kaçak Poşet", en: "Smuggled Bags at the Market", de: "Geschmuggelte Tüten auf dem Markt" },
    description: { tr: "Poşeti tamamen yasakladınız. Marketler uydu ama semt pazarında markasız poşetler yine dağıtılıyor. Tezgâhlara el altından toptancı getiriyor.", en: "You banned plastic bags outright. Supermarkets complied, but unbranded bags are back at the street market, supplied under the counter by wholesalers.", de: "Sie haben Plastiktüten ganz verboten. Die Supermärkte halten sich daran, doch auf dem Wochenmarkt tauchen wieder Tüten ohne Aufdruck auf, unter der Hand von Großhändlern geliefert." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste', 'marine'] },
    sources: [
      { label: "UNEP: kaçakçılık Kenya'nın poşet yasağını nasıl zayıflatıyor", url: 'https://www.unep.org/news-and-stories/story/how-smuggling-threatens-undermine-kenyas-plastic-bag-ban', status: 'partly-verified' },
      { label: "National Geographic: Kenya yasağı ve 'poşet kartelleri' (2019)", url: 'https://www.nationalgeographic.com/environment/2019/04/plastic-bag-bans-kenya-to-us-reduce-pollution.html', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Toptancıyı ve Üreticiyi Denetle", en: "Go After Wholesalers and Makers", de: "Großhändler und Hersteller kontrollieren" },
        effects: { budget: -50, happiness: -3, cleanliness: +12 },
        outcome: {
          what: { tr: "Birkaç depo basıldı, pazara poşet gelmez oldu. Pazarcılar bir hafta söylendi, sonra fileye alıştı.", en: "A few warehouses were raided and the bags stopped reaching the market. Stallholders grumbled for a week, then got used to string bags.", de: "Ein paar Lager wurden durchsucht, und die Tüten kamen nicht mehr auf den Markt. Die Händler murrten eine Woche, dann gewöhnten sie sich an Netze." },
          why: { tr: "Kaçak poşet tek tek tezgâhta değil, onu üreten ve taşıyan yerde durur. Kenya'da da yasaktan sonra poşet sınır ötesinden kaçak gelmeye devam etti.", en: "Smuggled bags are stopped where they are made and moved, not stall by stall. After Kenya's ban, too, bags kept being smuggled in across the border.", de: "Geschmuggelte Tüten stoppt man dort, wo sie hergestellt und transportiert werden, nicht an jedem Stand. Auch nach Kenias Verbot wurden weiter Tüten über die Grenze geschmuggelt." }
        }
      },
      {
        text: { tr: "Pazarcılara Bez Çanta ve File Dağıt", en: "Hand Out Cloth Bags and Nets", de: "Stoffbeutel und Netze verteilen" },
        effects: { budget: -40, happiness: +8, cleanliness: +5 },
        outcome: {
          what: { tr: "Pazarcılar çantaları sevdi, müşteriye de verdi. Kaçak poşet azaldı ama tamamen bitmedi.", en: "Stallholders liked the bags and passed them on to customers. Smuggled bags became rarer but did not disappear.", de: "Die Händler mochten die Beutel und gaben sie an Kunden weiter. Die Schmuggeltüten wurden seltener, verschwanden aber nicht." },
          why: { tr: "Yasak bir alternatif sunmadığında insanlar eskisini gizlice arar. Alternatifi kolaylaştırmak talebi düşürür, ama arzı kesmeden kaçakçılık sürer.", en: "When a ban offers no alternative, people quietly look for the old thing. Making the alternative easy cuts demand, but smuggling goes on while supply is untouched.", de: "Wenn ein Verbot keine Alternative bietet, suchen Menschen heimlich nach dem Alten. Eine einfache Alternative senkt die Nachfrage, doch solange das Angebot bleibt, geht der Schmuggel weiter." }
        }
      },
      {
        text: { tr: "Yasağı Gevşet, Ücrete Dön", en: "Relax the Ban, Go Back to a Fee", de: "Verbot lockern, zurück zur Gebühr" },
        effects: { budget: +20, happiness: +5, cleanliness: -8 },
        outcome: {
          what: { tr: "Poşet yeniden satılır oldu, pazarcılar rahatladı. Kıyıda ve derede poşet görmek yeniden olağanlaştı.", en: "Bags went back on sale and the stallholders relaxed. Bags on the shore and in the streams became an ordinary sight again.", de: "Tüten wurden wieder verkauft, und die Händler atmeten auf. Tüten am Ufer und im Bach wurden wieder ein gewohnter Anblick." },
          why: { tr: "Uygulanamayan bir yasak, uygulanan bir ücretten daha az işe yarar. Ama yasaktan geri adım atmak, kuralı delenin kazandığını da herkese gösterir.", en: "A ban that cannot be enforced does less than a fee that is. But stepping back from a ban also shows everyone that breaking the rule paid off.", de: "Ein Verbot, das nicht durchgesetzt wird, bewirkt weniger als eine Gebühr, die durchgesetzt wird. Doch wer vom Verbot zurückweicht, zeigt allen, dass sich der Regelbruch gelohnt hat." }
        }
      }
    ]
  },
  {
    id: 'plastic-bag-thin-loophole',
    follows: { eventId: 'plastic-ban', choices: [1], afterDays: 3 },
    title: { tr: "Ücretsiz İnce Poşet Açığı", en: "The Free Thin-Bag Loophole", de: "Das Schlupfloch der dünnen Gratistüten" },
    description: { tr: "Poşete ücret koydunuz ve kasadaki poşet kullanımı çok düştü. Ama plastik sanayicilerine göre meyve-sebze reyonundaki ücretsiz ince poşet kullanımı ikiye katlandı: insanlar alışverişi onlara koyuyor.", en: "You put a fee on bags and checkout bag use dropped sharply. But the plastics industry says use of the free thin bags in the fruit and vegetable aisle has doubled: people now carry their shopping in those.", de: "Sie haben eine Gebühr auf Tüten erhoben, und an der Kasse sank der Verbrauch stark. Doch laut der Kunststoffbranche hat sich der Verbrauch der kostenlosen dünnen Tüten an der Obst- und Gemüsetheke verdoppelt: Die Leute packen ihren Einkauf jetzt dort hinein." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste'] },
    sources: [
      { label: "Bloomberg HT: ücretli poşetle kullanım 11 ayda %77,27 düştü (2019)", url: 'https://www.bloomberght.com/plastik-poset-kullanim-orani-yuzde-77-27-dustu-2241615', status: 'partly-verified' },
      { label: "Diken: marketlerde ücretsiz ince poşet kullanımı iki kat arttı", url: 'https://www.diken.com.tr/?p=704543', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "İnce Poşeti de Ücretlendir", en: "Charge for Thin Bags Too", de: "Auch dünne Tüten bepreisen" },
        effects: { budget: +15, happiness: -6, cleanliness: +10 },
        outcome: {
          what: { tr: "Reyonlarda poşet tüketimi düştü. Bazı müşteriler domatesi tek tek tartmaktan şikâyet etti.", en: "Bag use in the aisles fell. Some customers complained about weighing tomatoes loose.", de: "Der Tütenverbrauch an der Theke sank. Manche Kunden beschwerten sich, Tomaten lose wiegen zu müssen." },
          why: { tr: "Fiyat, dokunduğu şeyi değil, ücretsiz kalanı büyütür. Ücretsiz kalan tek seçenek, kaçmak isteyen herkesin yolu olur.", en: "A price does not grow what it touches; it grows whatever is left free. The one free option becomes the way out for everyone.", de: "Ein Preis lässt nicht das wachsen, was er trifft, sondern das, was frei bleibt. Die einzige kostenlose Option wird zum Ausweg für alle." }
        }
      },
      {
        text: { tr: "Reyonlara Kâğıt Torba ve File Koy", en: "Stock Paper Sacks and Nets", de: "Papiertüten und Netze bereitstellen" },
        effects: { budget: -30, happiness: +4, cleanliness: +6 },
        outcome: {
          what: { tr: "Müşterinin bir kısmı fileye geçti. Kâğıt torbalar ıslak sebzede yırtıldı, şikâyet geldi.", en: "Some customers switched to nets. The paper sacks tore under wet vegetables, and complaints came in.", de: "Ein Teil der Kunden stieg auf Netze um. Die Papiertüten rissen unter nassem Gemüse, es kamen Beschwerden." },
          why: { tr: "Alternatif sunmak cezadan hoş görünür, ama kâğıdın da su, enerji ve ağaç bedeli var. En temiz poşet, tekrar tekrar kullanılandır.", en: "Offering an alternative feels kinder than a charge, but paper has its own water, energy and timber cost. The cleanest bag is the one used again and again.", de: "Eine Alternative wirkt freundlicher als eine Gebühr, doch Papier hat eigene Kosten an Wasser, Energie und Holz. Die sauberste Tüte ist die, die immer wieder benutzt wird." }
        }
      },
      {
        text: { tr: "Olduğu Gibi Bırak", en: "Leave It as It Is", de: "So lassen" },
        effects: { budget: 0, happiness: +3, cleanliness: -8 },
        outcome: {
          what: { tr: "Kasada poşet azdı, reyonda çoktu. Toplam plastik, kâğıt üstünde göründüğü kadar düşmedi.", en: "Few bags at the till, many in the aisle. Total plastic fell less than the headline number suggested.", de: "Wenige Tüten an der Kasse, viele an der Theke. Der Plastikverbrauch insgesamt sank weniger, als die Schlagzeile vermuten ließ." },
          why: { tr: "Bir kuralın başarısı yalnız ölçülen yerden okunursa, kaçak başka yerde birikir. Ücret kalın poşette işe yaradı, ince poşet açıkta kaldı.", en: "If a rule's success is read only where it is measured, the leak builds up elsewhere. The fee worked on thick bags; the thin ones were left out.", de: "Wird der Erfolg einer Regel nur dort gemessen, wo sie greift, sammelt sich das Leck woanders. Die Gebühr wirkte bei dicken Tüten, die dünnen blieben außen vor." }
        }
      }
    ]
  },
  {
    id: 'plastic-bag-clogged-drains',
    follows: { eventId: 'plastic-ban', choices: [2], afterDays: 4 },
    title: { tr: "Sağanakta Izgaralar Tıkandı", en: "Drains Choked in the Downpour", de: "Gullys im Platzregen verstopft" },
    description: { tr: "Poşet sektörünü serbest bıraktınız. İlk sağanakta yağmur ızgaraları poşetle tıkandı, alt geçitlerde su birikti, iki dükkânı su bastı.", en: "You left the bag industry alone. In the first downpour the storm drains clogged with bags, underpasses filled with water and two shops flooded.", de: "Sie haben die Tütenbranche gewähren lassen. Beim ersten Platzregen verstopften Tüten die Gullys, Unterführungen liefen voll und zwei Läden standen unter Wasser." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste', 'hazard'] },
    sources: [
      { label: "UNEP: Tek Kullanımlık Plastikler, Sürdürülebilirlik Yol Haritası (2018)", url: 'https://www.unep.org/resources/report/single-use-plastics-roadmap-sustainability', status: 'partly-verified' },
      { label: "Tearfund: plastik kirliliği ve seller (2023)", url: 'https://learn.tearfund.org/en/resources/research-report/plastic-pollution-and-flooding', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Acil Izgara Temizliği", en: "Emergency Drain Clearing", de: "Gullys sofort reinigen" },
        effects: { budget: -60, happiness: +8, cleanliness: +3 },
        outcome: {
          what: { tr: "Ekipler gece boyunca ızgaraları açtı, su çekildi. Bir sonraki yağmurda aynı ızgaralar yine doldu.", en: "Crews cleared the drains through the night and the water drained away. In the next rain the same drains filled up again.", de: "Trupps reinigten die Gullys die ganze Nacht, das Wasser lief ab. Beim nächsten Regen waren dieselben Gullys wieder voll." },
          why: { tr: "Temizlik sonucu siler, kaynağı değil. Poşet akmaya devam ettikçe ızgara temizliği her yağmurda tekrarlanan bir faturadır.", en: "Cleaning wipes away the result, not the source. As long as bags keep coming, clearing drains is a bill that comes back with every rain.", de: "Reinigung beseitigt die Folge, nicht die Quelle. Solange Tüten nachkommen, ist das Gullyreinigen eine Rechnung, die mit jedem Regen wiederkommt." }
        }
      },
      {
        text: { tr: "Şimdi Ücret ve Denetim Getir", en: "Bring In a Fee and Checks Now", de: "Jetzt Gebühr und Kontrollen einführen" },
        effects: { budget: -20, happiness: -8, cleanliness: +15 },
        outcome: {
          what: { tr: "Sektör itiraz etti, poşet kullanımı aylar içinde düştü. Su baskını yaşayan esnaf 'neden şimdi' diye sordu.", en: "The industry objected, and bag use fell within months. Shopkeepers who had been flooded asked why only now.", de: "Die Branche protestierte, der Tütenverbrauch sank binnen Monaten. Die überfluteten Händler fragten, warum erst jetzt." },
          why: { tr: "Izgaralar yağmur suyu için yapılır, poşet yükü için değil. UNEP, poşetin drenajı tıkayıp seli ağırlaştırdığını yasakların ilk gerekçelerinden biri olarak sayar.", en: "Storm drains are built for rain, not for a load of bags. UNEP lists bags blocking drainage and worsening floods among the first reasons countries gave for their bans.", de: "Gullys sind für Regen gebaut, nicht für Tütenmengen. UNEP nennt verstopfte Abflüsse und verschlimmerte Überschwemmungen als einen der ersten Gründe, mit denen Länder ihre Verbote begründeten." }
        }
      },
      {
        text: { tr: "Doğal Afet De, Geç", en: "Call It a Natural Disaster", de: "Als Naturkatastrophe abtun" },
        effects: { budget: 0, happiness: -15, cleanliness: -10 },
        outcome: {
          what: { tr: "Açıklama kimseyi ikna etmedi; ızgaradan poşet çıkaran fotoğraflar dolaştı. Sel sigortası olmayan esnaf zararı kendisi ödedi.", en: "Nobody believed it; photos of bags pulled from drains went round. Shopkeepers without flood insurance paid for the damage themselves.", de: "Niemand glaubte es; Fotos von Tüten aus den Gullys machten die Runde. Händler ohne Versicherung zahlten den Schaden selbst." },
          why: { tr: "Yağmur doğaldır, tıkanan ızgara değildir. Önlenebilir bir zararı afete yazmak, bir sonraki yağmurda aynı zararı garantiler.", en: "Rain is natural; a clogged drain is not. Calling a preventable loss a disaster guarantees the same loss in the next rain.", de: "Regen ist natürlich, ein verstopfter Gully nicht. Wer einen vermeidbaren Schaden zur Katastrophe erklärt, garantiert ihn beim nächsten Regen." }
        }
      }
    ]
  },
  {
    id: 'factory-repeat-offender',
    follows: { eventId: 'factory-waste', choices: [1], afterDays: 5 },
    title: { tr: "Aynı Fabrika, Aynı Boru", en: "Same Factory, Same Pipe", de: "Dieselbe Fabrik, dasselbe Rohr" },
    description: { tr: "Ceza kestiğiniz fabrika cezayı ödedi. Balıkçılar nehrin aynı noktasında yine köpük gördü: boru gece açılıyor.", en: "The factory you fined paid up. Fishers have seen foam at the same spot on the river again: the pipe is opened at night.", de: "Die Fabrik, die Sie bestraft haben, hat bezahlt. Fischer sehen an derselben Stelle im Fluss wieder Schaum: Das Rohr wird nachts geöffnet." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['water', 'waste'] },
    sources: [
      { label: "EPA (ABD): ceza, kurala uymamanın kazancını geri almalı", url: 'https://19january2021snapshot.epa.gov/sites/static/files/documents/penasm-civpen-mem.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Deşarj Borusuna Sürekli Ölçüm Tak", en: "Install Continuous Monitoring", de: "Dauermessung installieren" },
        effects: { budget: -50, happiness: +3, cleanliness: +12 },
        outcome: {
          what: { tr: "Deşarj noktasına sayaç ve numune cihazı kondu. Gece boşaltmaları ilk hafta kayda geçti, sonra kesildi.", en: "A meter and sampler went onto the discharge point. Night releases were logged in the first week, then stopped.", de: "Am Einleitpunkt wurden Zähler und Probenehmer angebracht. Nächtliche Einleitungen wurden in der ersten Woche erfasst und hörten dann auf." },
          why: { tr: "Ceza, ancak yakalanma ihtimali kadar caydırır. Gece kimse bakmıyorsa kirletmenin beklenen bedeli sıfıra yakındır; sürekli ölçüm bu ihtimali bire çeker.", en: "A fine deters only as much as the chance of being caught. If nobody looks at night, the expected cost of polluting is close to zero; continuous monitoring pushes that chance towards certain.", de: "Eine Strafe schreckt nur so weit ab wie die Wahrscheinlichkeit, erwischt zu werden. Schaut nachts niemand hin, kostet Verschmutzen fast nichts; Dauermessung macht das Erwischtwerden nahezu sicher." }
        }
      },
      {
        text: { tr: "Faaliyeti Arıtma Kurulana Kadar Durdur", en: "Halt Production Until It Treats", de: "Betrieb bis zur Kläranlage stoppen" },
        effects: { budget: -90, happiness: -8, cleanliness: +16 },
        outcome: {
          what: { tr: "Fabrika üç hafta kapalı kaldı ve arıtma ünitesini kurdu. İşçiler maaşlarının gecikmesine kızdı.", en: "The factory stayed shut for three weeks and installed treatment. Workers were angry about late wages.", de: "Die Fabrik blieb drei Wochen geschlossen und baute eine Kläranlage. Die Beschäftigten ärgerten sich über verspätete Löhne." },
          why: { tr: "Tekrarlayan ihlalde para cezası artık iş yapmanın bir masrafına dönüşmüştür. Üretimi arıtmaya bağlamak, kirletmeyi kârlı olmaktan çıkarır.", en: "For a repeat offender, a fine has become just another cost of business. Tying production to treatment makes polluting stop paying.", de: "Für einen Wiederholungstäter ist die Strafe nur noch ein Betriebskostenposten. Wer die Produktion an die Reinigung knüpft, macht Verschmutzung unrentabel." }
        }
      },
      {
        text: { tr: "Bir Ceza Daha Kes", en: "Fine It Again", de: "Noch einmal bestrafen" },
        effects: { budget: +30, happiness: -5, cleanliness: -8 },
        outcome: {
          what: { tr: "Fabrika ikinci cezayı da ödedi. Köpük bir ay sonra yeniden göründü.", en: "The factory paid the second fine too. The foam was back a month later.", de: "Die Fabrik zahlte auch die zweite Strafe. Einen Monat später war der Schaum zurück." },
          why: { tr: "Ceza, arıtmamakla kazanılandan küçük kaldıkça şirket için bir fiyat etiketidir. ABD Çevre Ajansı cezayı bu yüzden en az o kazanç kadar tutmayı hedefler.", en: "As long as the fine is smaller than the money saved by not treating, it is a price tag for the company. That is why the US environment agency aims for fines at least as large as that gain.", de: "Solange die Strafe kleiner ist als die Ersparnis, ist sie für die Firma ein Preisschild. Deshalb will die US-Umweltbehörde Strafen mindestens in Höhe dieses Gewinns." }
        }
      }
    ]
  },
  {
    id: 'ewaste-returned',
    follows: { eventId: 'ewaste-dump', choices: [1], afterDays: 6 },
    title: { tr: "Gönderilen Atık Geri Döndü", en: "The Exported Waste Came Back", de: "Der exportierte Müll ist zurück" },
    description: { tr: "Yurt dışına gönderdiğiniz elektronik atık konteynerleri limanda bekliyor: alıcı ülke 'ikinci el eşya' beyanını kabul etmedi ve yükü masrafı size ait olmak üzere iade etti.", en: "The e-waste containers you shipped abroad are sitting at the port: the receiving country rejected the 'second-hand goods' declaration and sent the load back at your cost.", de: "Die exportierten Elektroschrott-Container stehen im Hafen: Das Empfängerland hat die Angabe 'Gebrauchtware' nicht anerkannt und die Ladung auf Ihre Kosten zurückgeschickt." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste'] },
    sources: [
      { label: "Malay Mail: Malezya 2019'dan beri 267 kaçak plastik atık konteynerini iade etti (2021)", url: 'https://www.malaymail.com/news/malaysia/2021/04/06/malaysia-sends-back-over-300-containers-of-illicit-plastic-waste-says-minis/1964369', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Geri Al ve Lisanslı Tesiste İşle", en: "Take It Back and Process It Properly", de: "Zurücknehmen und fachgerecht verwerten" },
        effects: { budget: -90, happiness: +3, cleanliness: +12 },
        outcome: {
          what: { tr: "Konteynerler lisanslı bir tesise gitti. Değerli metallerin bir kısmı geri kazanıldı, masrafın tamamı çıkmadı.", en: "The containers went to a licensed plant. Some of the valuable metals were recovered; it did not cover the whole cost.", de: "Die Container gingen an eine zugelassene Anlage. Ein Teil der Edelmetalle wurde zurückgewonnen, die Kosten deckte das nicht." },
          why: { tr: "Atık sınırı geçince yok olmaz, yalnız el değiştirir. Basel Sözleşmesi'ne göre izinsiz gönderilen yükün geri alınması gönderen ülkenin yükümlülüğüdür.", en: "Waste does not vanish at the border, it only changes hands. Under the Basel Convention, the sending country must take back a shipment sent without consent.", de: "Müll verschwindet nicht an der Grenze, er wechselt nur den Besitzer. Nach dem Basler Übereinkommen muss das Versandland eine ohne Zustimmung verschickte Ladung zurücknehmen." }
        }
      },
      {
        text: { tr: "Aracı Firmaya Dava Aç, Masrafı Ona Yükle", en: "Sue the Broker for the Cost", de: "Den Vermittler auf die Kosten verklagen" },
        effects: { budget: -30, happiness: +6, cleanliness: +5 },
        outcome: {
          what: { tr: "Dava açıldı, firma iflas dedi. Konteynerler dava bitene kadar limanda bekledi, yağmur aldı.", en: "The case was filed and the firm declared itself bankrupt. The containers sat at the port, in the rain, until the case ended.", de: "Die Klage wurde eingereicht, die Firma meldete Insolvenz an. Die Container standen bis zum Urteil im Regen am Hafen." },
          why: { tr: "Sorumluluğu aracıya yüklemek adildir ama aracı çoğu zaman tam bunun için kurulmuş küçük bir şirkettir. Atık o sırada bekler ve sızar.", en: "Putting the blame on the broker is fair, but brokers are often small firms set up for exactly this. Meanwhile the waste waits and leaks.", de: "Den Vermittler haftbar zu machen ist gerecht, doch Vermittler sind oft kleine Firmen, die genau dafür gegründet wurden. Der Müll wartet derweil und sickert." }
        }
      },
      {
        text: { tr: "Başka Bir Ülkeye Yeniden Gönder", en: "Ship It to Another Country", de: "In ein anderes Land verschiffen" },
        effects: { budget: +20, happiness: -10, cleanliness: -10 },
        outcome: {
          what: { tr: "Yük başka bir limana yola çıktı. Bir çevre örgütü konteyner numaralarını yayımladı.", en: "The load set off for another port. An environmental group published the container numbers.", de: "Die Ladung brach zu einem anderen Hafen auf. Eine Umweltorganisation veröffentlichte die Containernummern." },
          why: { tr: "Bir kez reddedilen yük izlenir. Atığı yeni bir adrese göndermek sorunu çözmez, ikinci bir ülkeyi aynı kurşun ve dumana maruz bırakır.", en: "A load that has been refused once is watched. Sending it to a new address does not solve anything; it exposes a second country to the same lead and smoke.", de: "Eine einmal abgelehnte Ladung wird beobachtet. Eine neue Adresse löst nichts, sie setzt ein zweites Land demselben Blei und Rauch aus." }
        }
      }
    ]
  },
  {
    id: 'solar-farmland-backlash',
    follows: { eventId: 'solar-incentive', choices: [0], afterDays: 5 },
    title: { tr: "Panellerin Altında Ürün Yok", en: "No Crops Under the Panels", de: "Keine Ernte unter den Modulen" },
    description: { tr: "Tarım arazisine güneş santrali kurulmasına izin verdiniz. Toprağını kiraya veren köylüler şimdi ekecek yer bulamıyor, kooperatif hasadın düştüğünü söylüyor.", en: "You allowed solar plants on farmland. Villagers who leased their land now have nowhere to sow, and the cooperative says the harvest is down.", de: "Sie haben Solarparks auf Ackerland erlaubt. Die Dorfbewohner, die ihr Land verpachtet haben, finden keine Fläche mehr zum Säen, und die Genossenschaft meldet eine geringere Ernte." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['landuse', 'energy'] },
    sources: [
      { label: "Fraunhofer ISE: tarımsal fotovoltaik (agrivoltaik)", url: 'https://www.ise.fraunhofer.de/en/key-topics/integrated-photovoltaics/agrophotovoltaics-apv.html', status: 'partly-verified' },
      { label: "Fraunhofer ISE: 2018 sıcak yazında agrivoltaik hasat sonuçları", url: 'https://www.ise.fraunhofer.de/en/press-media/press-releases/2019/agrophotovoltaics-hight-harvesting-yield-in-hot-summer-of-2018.html', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Panelleri Yükselt, Altında Tarım Yapılsın", en: "Raise the Panels and Farm Underneath", de: "Module anheben und darunter anbauen" },
        effects: { budget: -70, happiness: +6, cleanliness: +5 },
        outcome: {
          what: { tr: "Paneller traktör geçecek yüksekliğe taşındı. Altına ekilen patates ve kereviz sıcak yazda iyi dayandı.", en: "The panels were raised high enough for a tractor. Potatoes and celeriac grown underneath held up well in the hot summer.", de: "Die Module wurden traktorhoch gesetzt. Kartoffeln und Sellerie darunter hielten den heißen Sommer gut aus." },
          why: { tr: "Aynı arazide hem elektrik hem ürün almak mümkün. Fraunhofer'in denemesinde 2018'in sıcak yazında panel gölgesi bazı ürünlerde verimi artırdı; patates ekilen tarlada arazi kullanım verimi %186'ya çıktı.", en: "The same land can give both power and crops. In Fraunhofer's trial during the hot summer of 2018, panel shade raised yields for some crops, and land-use efficiency reached 186% on the potato field.", de: "Dieselbe Fläche kann Strom und Ernte liefern. In Fraunhofers Versuch im heißen Sommer 2018 steigerte der Modulschatten bei manchen Kulturen den Ertrag; auf dem Kartoffelfeld erreichte die Flächennutzung 186 %." }
        }
      },
      {
        text: { tr: "Köylüye Kira Artışı Sağla", en: "Get the Villagers Higher Rent", de: "Den Dorfbewohnern höhere Pacht sichern" },
        effects: { budget: -40, happiness: +12, cleanliness: 0 },
        outcome: {
          what: { tr: "Kiralar yükseldi, şikâyetler azaldı. Gençler köyde tarla değil kira beklemeye başladı.", en: "Rents went up and complaints died down. The young people in the village began waiting for rent rather than working fields.", de: "Die Pachten stiegen, die Beschwerden ließen nach. Die Jungen im Dorf warteten fortan auf Pacht statt auf die Ernte." },
          why: { tr: "Para mutsuzluğu giderir ama kaybolan toprağı geri getirmez. Tarım arazisi bir kez başka işe geçince geri dönmesi zordur.", en: "Money eases discontent but does not bring the lost land back. Once farmland goes to another use, it rarely returns.", de: "Geld lindert den Unmut, bringt aber das verlorene Land nicht zurück. Ist Ackerland einmal umgewidmet, kehrt es selten zurück." }
        }
      },
      {
        text: { tr: "Sözleşme Sözleşmedir", en: "A Contract Is a Contract", de: "Vertrag ist Vertrag" },
        effects: { budget: +20, happiness: -12, cleanliness: -3 },
        outcome: {
          what: { tr: "Santral üretmeye devam etti. Kooperatif bir sonraki yıl tohum siparişini yarıya indirdi.", en: "The plant kept producing. The cooperative halved its seed order the following year.", de: "Der Solarpark produzierte weiter. Die Genossenschaft halbierte im Folgejahr ihre Saatgutbestellung." },
          why: { tr: "Temiz enerji ile gıda üretimi aynı toprağa yarışırsa, kaybeden genelde toprağını en ucuza verendir.", en: "When clean power and food compete for the same soil, the loser is usually whoever sold the land cheapest.", de: "Wenn saubere Energie und Nahrung um denselben Boden konkurrieren, verliert meist, wer sein Land am billigsten hergab." }
        }
      }
    ]
  },
  {
    id: 'marmara-mucilage-returns',
    regionId: 'marmara',
    seasons: [0, 1],
    follows: { eventId: 'istanbul-mucilage', choices: [0], afterDays: 7 },
    title: { tr: "Müsilaj Geri Döndü", en: "The Sea Snot Is Back", de: "Der Meeresschleim ist zurück" },
    description: { tr: "Geçen sefer yüzeydeki müsilajı topladınız. Bilim kurulu bu kez 20-30 metre derinlikte yoğun tabaka buldu; yüzey temiz göründü ama deniz aynı.", en: "Last time you skimmed the mucilage off the surface. This time the science board found a dense layer at 20–30 metres; the surface looked clean but the sea had not changed.", de: "Letztes Mal haben Sie den Schleim von der Oberfläche abgeschöpft. Diesmal fand der Wissenschaftsrat eine dichte Schicht in 20 bis 30 Metern Tiefe; die Oberfläche sah sauber aus, das Meer war dasselbe." },
    location: { provinces: ['İstanbul', 'Kocaeli', 'Tekirdağ', 'Yalova', 'Bursa'] },
    tags: { pollution: ['marine', 'water'] },
    sources: [
      { label: "Marmara Belediyeler Birliği: Marmara Denizi Bilim ve Teknik Kurulu ihtiyaçlar ve çözüm önerileri raporu", url: 'https://marmara.gov.tr/uploads/mbb-marmara-denizi-bilim-ve-teknik-kurulu-ichtiyacglar-ve-cgoezuem-oenerileri-raporu.pdf', status: 'partly-verified' },
      { label: "CNN Türk: müsilaj 20-30 metre derinlikte yoğunlaştı", url: 'https://cnnturk.com/turkiye/galeri/uzman-isimler-incelemelerde-bulundu-kabus-geri-mi-donuyor-2271082', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Arıtmaları İleri Kademeye Geçir", en: "Upgrade Treatment to Advanced Level", de: "Klärwerke auf weitergehende Stufe bringen" },
        effects: { budget: -190, happiness: -3, cleanliness: +25 },
        outcome: {
          what: { tr: "Büyük arıtmalarda azot ve fosfor giderimi başladı. Etkisi bu yaz değil, sonraki yazlarda görülecek.", en: "Nitrogen and phosphorus removal began at the big plants. The effect will show not this summer but in the summers after.", de: "In den großen Klärwerken begann die Entfernung von Stickstoff und Phosphor. Die Wirkung zeigt sich nicht in diesem, sondern in den nächsten Sommern." },
          why: { tr: "Müsilajı besleyen, denize giren azot ve fosfordur. Yüzeyi toplamak görüntüyü düzeltir; besin yükü kesilmedikçe her ılık baharda yeniden oluşur.", en: "What feeds the mucilage is the nitrogen and phosphorus entering the sea. Skimming fixes the view; unless the nutrient load is cut, it forms again every warm spring.", de: "Was den Schleim nährt, sind Stickstoff und Phosphor, die ins Meer gelangen. Abschöpfen verbessert den Anblick; ohne weniger Nährstoffe bildet er sich in jedem warmen Frühjahr neu." }
        }
      },
      {
        text: { tr: "Yine Yüzeyi Topla", en: "Skim the Surface Again", de: "Wieder die Oberfläche abschöpfen" },
        effects: { budget: -140, happiness: +12, cleanliness: +3 },
        outcome: {
          what: { tr: "Sahiller iki haftada temizlendi, plajlar açıldı. Dipteki tabakaya dokunulmadı.", en: "The shores were cleaned in two weeks and the beaches reopened. The layer below was not touched.", de: "Die Ufer waren in zwei Wochen sauber, die Strände öffneten. Die Schicht in der Tiefe blieb unberührt." },
          why: { tr: "Görünen kısmı temizlemek hızlı alkış getirir. Ama müsilaj dibe çöktüğünde oksijeni tüketir; balığı ve dip canlılarını boğan kısım görünmeyendir.", en: "Cleaning the visible part brings quick applause. But mucilage that sinks uses up oxygen; the part that smothers fish and seabed life is the part no one sees.", de: "Das Sichtbare zu säubern bringt schnellen Beifall. Doch absinkender Schleim zehrt Sauerstoff; was Fische und Bodenleben erstickt, ist der unsichtbare Teil." }
        }
      },
      {
        text: { tr: "Kendiliğinden Dağılmasını Bekle", en: "Wait for It to Disperse", de: "Abwarten, bis er sich auflöst" },
        effects: { budget: 0, happiness: -15, cleanliness: -15 },
        outcome: {
          what: { tr: "Fırtına tabakayı dağıttı ama balıkçılar ağlarını haftalarca temizleyemedi. Turizm sezonu kötü başladı.", en: "A storm broke up the layer, but fishers could not clean their nets for weeks. The tourist season started badly.", de: "Ein Sturm zerriss die Schicht, doch die Fischer bekamen ihre Netze wochenlang nicht sauber. Die Saison begann schlecht." },
          why: { tr: "Müsilaj ısınmanın ve kirliliğin ortak ürünüdür. Kendi kendine dağılan, ortadan kalkmaz; çöker ve bir sonraki sezonun zeminini hazırlar.", en: "Mucilage is the joint product of warming and pollution. What disperses on its own does not go away; it sinks and prepares the ground for the next season.", de: "Meeresschleim ist das gemeinsame Produkt von Erwärmung und Verschmutzung. Was sich von selbst auflöst, verschwindet nicht; es sinkt ab und bereitet die nächste Saison vor." }
        }
      }
    ]
  },
  {
    id: 'konya-drip-rebound',
    solvedBy: 'anatolian-well-meters',
    regionId: 'anatolian',
    follows: { eventId: 'konya-sinkhole', choices: [1], afterDays: 6 },
    title: { tr: "Damla Sulamayla Ekim Alanı Büyüdü", en: "Drip Irrigation Grew the Fields", de: "Tropfbewässerung vergrößerte die Felder" },
    description: { tr: "Damla sulamayı sübvanse ettiniz. Tarla başına su azaldı ama çiftçiler kazandıkları suyla yeni tarla açtı, mısır ve şeker pancarı arttı. Kuyulardaki seviye düşmeye devam ediyor.", en: "You subsidised drip irrigation. Each field uses less water, but farmers used the saved water to open new fields, and maize and sugar beet expanded. Well levels keep falling.", de: "Sie haben Tropfbewässerung subventioniert. Jedes Feld braucht weniger Wasser, doch die Bauern legten mit dem gesparten Wasser neue Felder an, Mais und Zuckerrüben nahmen zu. Die Brunnenpegel sinken weiter." },
    location: { provinces: ['Konya', 'Karaman', 'Aksaray'] },
    tags: { pollution: ['groundwater', 'soil'] },
    sources: [
      { label: "PNAS (Ward ve Pulido-Velázquez, 2008): sulamada tasarruf su kullanımını artırabilir", url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2584147', status: 'partly-verified' },
      { label: "ANU: Murray-Darling'de sulama desteği alan çiftlikler %21-28 daha fazla su çekti", url: 'https://openresearch-repository.anu.edu.au/items/46d75f0a-70e8-4f4f-a3d8-a93b926a4855', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kuyulara Sayaç ve Havza Kotası Koy", en: "Meter the Wells and Set a Basin Cap", de: "Brunnen messen und Beckenobergrenze setzen" },
        effects: { budget: -50, happiness: -10, cleanliness: +15 },
        outcome: {
          what: { tr: "Her kuyunun yıllık hakkı belli oldu. Yeni açılan tarlaların bir kısmı geri bırakıldı, çiftçiler kızdı.", en: "Every well got a yearly allowance. Some of the new fields were given up, and farmers were angry.", de: "Jeder Brunnen bekam ein Jahreskontingent. Ein Teil der neuen Felder wurde aufgegeben, die Bauern waren verärgert." },
          why: { tr: "Verimli teknoloji suyu tarlada kurtarır, havzada değil. Tasarruf edilen su başka tarlaya giderse toplam çekim artar; tavan konmadıkça damla sulama yeraltı suyunu korumaz.", en: "Efficient technology saves water on the field, not in the basin. If the saved water goes to another field, total withdrawal rises; without a cap, drip irrigation does not protect groundwater.", de: "Effiziente Technik spart Wasser auf dem Feld, nicht im Einzugsgebiet. Fließt das Gesparte auf ein anderes Feld, steigt die Entnahme; ohne Obergrenze schützt Tropfbewässerung das Grundwasser nicht." }
        }
      },
      {
        text: { tr: "Su Yoğun Ürünlere Desteği Kes", en: "Cut Support for Thirsty Crops", de: "Förderung durstiger Kulturen streichen" },
        effects: { budget: +10, happiness: -12, cleanliness: +10 },
        outcome: {
          what: { tr: "Mısır desteği kalktı, bazı çiftçiler nohut ve arpaya döndü. Şeker fabrikası pancar az geldi diye şikâyet etti.", en: "Support for maize was dropped and some farmers went back to chickpeas and barley. The sugar factory complained of short beet supplies.", de: "Die Maisförderung fiel weg, manche Bauern kehrten zu Kichererbsen und Gerste zurück. Die Zuckerfabrik klagte über zu wenig Rüben." },
          why: { tr: "Ne ekildiği, nasıl sulandığından daha çok su belirler. Kurak bir havzada su yoğun ürünü desteklemek, kuyuyu daha derine kazdırmaktır.", en: "What is grown decides water use more than how it is watered. Supporting thirsty crops in a dry basin means drilling wells deeper.", de: "Was angebaut wird, bestimmt den Wasserverbrauch mehr als die Art der Bewässerung. Durstige Kulturen in einem trockenen Becken zu fördern heißt, Brunnen tiefer zu bohren." }
        }
      },
      {
        text: { tr: "Rekolte Arttı, Devam", en: "Harvests Are Up, Carry On", de: "Ernte steigt, weiter so" },
        effects: { budget: +30, happiness: +8, cleanliness: -15 },
        outcome: {
          what: { tr: "Ova bu yıl rekor kırdı. Aynı yıl iki yeni obruk açıldı.", en: "The plain set a record this year. In the same year two new sinkholes opened.", de: "Die Ebene erzielte dieses Jahr einen Rekord. Im selben Jahr öffneten sich zwei neue Erdfälle." },
          why: { tr: "Rekolte bugünün suyunu değil, yarının yeraltı suyunu harcar. Obruklar, boşalan akiferin üstündeki toprağın çökmesidir.", en: "The harvest spends not today's water but tomorrow's groundwater. Sinkholes are the ground collapsing over an emptying aquifer.", de: "Die Ernte verbraucht nicht das Wasser von heute, sondern das Grundwasser von morgen. Erdfälle sind der Boden, der über einem sich leerenden Grundwasserleiter einbricht." }
        }
      }
    ]
  },
  {
    id: 'blacksea-hes-dry-stream',
    solvedBy: 'blacksea-stream-gauges',
    regionId: 'blacksea',
    seasons: [1, 2],
    follows: { eventId: 'blacksea-hes', choices: [1], afterDays: 5 },
    title: { tr: "Regülatörün Altında Dere Kurudu", en: "The Stream Ran Dry Below the Weir", de: "Unter dem Wehr ist der Bach ausgetrocknet" },
    description: { tr: "HES inşaatını güvenlik güçleriyle sürdürdünüz. Santral çalışıyor; ama regülatörle santral arasındaki birkaç kilometrelik dere yatağında yazın yalnız taşlar kaldı, alabalık yok.", en: "You pushed the HPP through with security forces. The plant runs, but the few kilometres of stream between the weir and the turbines are bare stones in summer, and the trout are gone.", de: "Sie haben das Wasserkraftwerk mit Sicherheitskräften durchgesetzt. Es läuft, doch auf den paar Kilometern zwischen Wehr und Turbinen liegen im Sommer nur Steine, die Forellen sind weg." },
    location: { provinces: ['Rize', 'Artvin', 'Trabzon'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "Zengin ve diğ. (2017): Doğu Karadeniz'de HES'lerin dere yatağı ve alabalık üzerine etkisi", url: 'https://dergipark.org.tr/en/download/article-file/355571', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Can Suyunu Artır, Anlık Ölçüm Koy", en: "Raise the Minimum Flow and Meter It", de: "Mindestabfluss erhöhen und messen" },
        effects: { budget: -60, happiness: +15, cleanliness: +12 },
        outcome: {
          what: { tr: "Regülatörün altına bırakılan su artırıldı ve ölçüm herkese açık oldu. Santral daha az üretti.", en: "The water released below the weir was increased and the readings were made public. The plant produced less.", de: "Die unter dem Wehr abgegebene Wassermenge wurde erhöht, die Messwerte öffentlich gemacht. Das Kraftwerk erzeugte weniger." },
          why: { tr: "Derenin canlı kalması için yatakta yeterli su kalmalı. Doğu Karadeniz'de yapılan bir çalışma, regülatör ile santral arasındaki yatakta akışın bozulmasının alabalık popülasyonunu düşürdüğünü buldu.", en: "For a stream to stay alive, enough water must stay in its bed. A study in the eastern Black Sea found that disrupted flow between weir and plant cut trout populations.", de: "Damit ein Bach lebt, muss genug Wasser im Bett bleiben. Eine Studie an der östlichen Schwarzmeerküste fand, dass gestörter Abfluss zwischen Wehr und Kraftwerk die Forellenbestände verringerte." }
        }
      },
      {
        text: { tr: "Santrali Durdur, Dereyi Geri Ver", en: "Shut the Plant, Give the Stream Back", de: "Kraftwerk stilllegen, Bach zurückgeben" },
        effects: { budget: -120, happiness: +8, cleanliness: +15 },
        outcome: {
          what: { tr: "Köylüler dereye döndü, şirket tazminat istedi. Bölgede başka HES ruhsatları da sorgulanmaya başladı.", en: "The villagers got their stream back and the company demanded compensation. Other HPP licences in the region started being questioned.", de: "Die Dorfbewohner bekamen ihren Bach zurück, die Firma verlangte Entschädigung. Auch andere Konzessionen in der Region wurden infrage gestellt." },
          why: { tr: "Küçük bir santralin enerjisi, bir vadinin suyunu, balığını ve geçimini karşılamayabilir. Geri adım pahalıdır ama baştaki zorlamanın bedelidir.", en: "A small plant's power may not be worth a valley's water, fish and livelihoods. Backing down is costly, but it is the price of forcing it through in the first place.", de: "Der Strom eines kleinen Kraftwerks wiegt Wasser, Fische und Lebensgrundlage eines Tals womöglich nicht auf. Der Rückzug ist teuer, aber der Preis des anfänglichen Durchdrückens." }
        }
      },
      {
        text: { tr: "Şirketin Ölçümüne Güven", en: "Trust the Company's Readings", de: "Den Messungen der Firma vertrauen" },
        effects: { budget: +20, happiness: -20, cleanliness: -10 },
        outcome: {
          what: { tr: "Şirket can suyunu bıraktığını söyledi. Köylüler kuru yatağın videosunu çekip paylaştı.", en: "The company said it released the minimum flow. Villagers filmed the dry bed and shared it.", de: "Die Firma erklärte, den Mindestabfluss abzugeben. Die Dorfbewohner filmten das trockene Bett und teilten es." },
          why: { tr: "Ölçen ile ölçülen aynıysa ölçüm güven vermez. Elektrik satan bir şirket için yatağa bırakılan her damla kayıp gelirdir.", en: "When the one measuring is the one being measured, the reading earns no trust. For a firm selling power, every drop left in the bed is lost income.", de: "Wenn Messender und Gemessener dieselben sind, schafft die Messung kein Vertrauen. Für eine Firma, die Strom verkauft, ist jeder Tropfen im Bachbett entgangener Umsatz." }
        }
      }
    ]
  },
  {
    id: 'aegean-lignite-dust',
    regionId: 'aegean',
    seasons: [0, 1, 2],
    follows: { eventId: 'aegean-olive-vs-lignite', choices: [1], afterDays: 6 },
    title: { tr: "Ocağın Tozu Komşu Zeytinlikte", en: "Mine Dust on the Neighbouring Grove", de: "Grubenstaub auf dem Nachbarhain" },
    description: { tr: "Zeytinliğin kesilip linyit ocağı açılmasına izin verdiniz. Şimdi komşu bahçelerdeki zeytin yaprakları gri bir tozla kaplı; üreticiler çiçeklerin tutmadığını söylüyor.", en: "You allowed the grove to be cut for a lignite pit. Now the olive leaves in the neighbouring orchards are coated in grey dust, and growers say the flowers are not setting.", de: "Sie haben erlaubt, den Hain für eine Braunkohlegrube zu roden. Jetzt sind die Olivenblätter in den Nachbarhainen grau bestäubt, und die Bauern sagen, die Blüten setzen nicht an." },
    location: { provinces: ['Muğla'] },
    tags: { pollution: ['air', 'soil', 'landuse'] },
    sources: [
      { label: "BirGün: Yatağan raporu, açık ocak madeni Turgut köyündeki zeytinlikleri tehdit ediyor", url: 'https://www.birgun.net/haber/yatagan-ile-ilgili-carpici-rapor-koyleri-yok-ettiler-sira-zeytinliklerde-215906', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Toz Bastırma ve Toz Ölçümü Zorunlu", en: "Require Dust Control and Monitoring", de: "Staubbindung und Messung vorschreiben" },
        effects: { budget: -40, happiness: +8, cleanliness: +8 },
        outcome: {
          what: { tr: "Yollar sulandı, nakliye kamyonları örtüldü, köye toz ölçer kondu. Toz azaldı, maden üretimi yavaşladı.", en: "Haul roads were watered, trucks covered and a dust meter put in the village. Dust fell, and the mine slowed down.", de: "Fahrwege wurden bewässert, Lastwagen abgedeckt und im Dorf ein Staubmesser aufgestellt. Der Staub nahm ab, die Grube förderte langsamer." },
          why: { tr: "Yaprakta biriken toz fotosentezi azaltır ve çiçeğin döllenmesini zorlaştırır. Tozun çoğu ocaktan değil, kamyon yolundan ve açık yığınlardan kalkar; bastırılabilir.", en: "Dust on leaves cuts photosynthesis and makes it harder for flowers to set. Most of it rises not from the pit itself but from haul roads and open piles, and it can be suppressed.", de: "Staub auf Blättern mindert die Photosynthese und erschwert den Fruchtansatz. Der meiste Staub stammt nicht aus der Grube selbst, sondern von Fahrwegen und offenen Halden und lässt sich binden." }
        }
      },
      {
        text: { tr: "Zeytinciye Tazminat Öde", en: "Compensate the Growers", de: "Die Olivenbauern entschädigen" },
        effects: { budget: -60, happiness: +12, cleanliness: 0 },
        outcome: {
          what: { tr: "Üreticiler bu yılın kaybını aldı. Toz aynen devam etti, bazıları bahçesini madene satmayı düşünmeye başladı.", en: "The growers were paid for this year's loss. The dust went on as before, and some started thinking of selling their orchards to the mine.", de: "Die Bauern wurden für den diesjährigen Verlust entschädigt. Der Staub blieb, und manche dachten daran, ihren Hain an die Grube zu verkaufen." },
          why: { tr: "Tazminat zararı öder, sebebini değil. Her yıl ödenen tazminat, madenin genişlemesinin önündeki son engeli de kaldırır.", en: "Compensation pays for the damage, not its cause. Paying every year also removes the last obstacle to the mine expanding.", de: "Entschädigung bezahlt den Schaden, nicht die Ursache. Jedes Jahr gezahlt, räumt sie auch das letzte Hindernis für die Erweiterung der Grube aus dem Weg." }
        }
      },
      {
        text: { tr: "Madenin İşine Karışma", en: "Leave the Mine Alone", de: "Die Grube in Ruhe lassen" },
        effects: { budget: +20, happiness: -15, cleanliness: -10 },
        outcome: {
          what: { tr: "Ocak tam kapasite çalıştı. Komşu köyde hasat düştü, zeytinyağı kooperatifi ilk kez kayıp verdi.", en: "The pit ran at full capacity. The neighbouring village's harvest fell and the olive oil cooperative posted its first loss.", de: "Die Grube lief auf voller Kapazität. Im Nachbardorf sank die Ernte, die Olivenölgenossenschaft schrieb erstmals Verlust." },
          why: { tr: "Bir zeytinliği kesmek komşusunu da etkiler; maden sınırı tapuda biter, toz bitmez.", en: "Cutting one grove affects its neighbours too; the mine's border ends on the deed, the dust does not.", de: "Wer einen Hain rodet, trifft auch die Nachbarn; die Grenze der Grube endet im Grundbuch, der Staub nicht." }
        }
      }
    ]
  },

  // --- Sonuçlar: dokuz ortak krizin her seçeneği, kararın ardından yeni bir krize yol açar ---
  {
    id: 'factory-locked-gate',
    follows: { eventId: 'factory-waste', choices: [0], afterDays: 4 },
    title: { tr: "Kilitli Kapının Önünde", en: "At the Locked Gate", de: "Vor dem verschlossenen Tor" },
    description: { tr: "Nehre atık döken fabrikayı kapattınız. Su berraklaşıyor ama işçiler kilitli kapının önünde bekliyor ve neyle geçineceklerini soruyor.", en: "You shut the factory that was dumping waste into the river. The water is clearing, but its workers are waiting at the locked gate and asking what they are supposed to live on.", de: "Sie haben die Fabrik geschlossen, die ihren Abfall in den Fluss leitete. Das Wasser wird klarer, doch vor dem verschlossenen Tor warten die Beschäftigten und fragen, wovon sie leben sollen." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['water'] },
    sources: [
      { label: "ILO: adil geçiş rehberi, beceri eğitimi ve sosyal koruma", url: 'https://www.ilo.org/resource/news/ilo-adopts-guidelines-sustainable-development-decent-work-and-green-jobs', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "İşçileri Nehir Onarımı İçin Eğit", en: "Retrain Them to Restore the River", de: "Für die Flusssanierung umschulen" },
        effects: { budget: -50, happiness: +10, cleanliness: +6 },
        outcome: {
          what: { tr: "İşçilerin bir kısmı kursa yazıldı ve kıyıda çalışmaya başladı. Yaşı ilerlemiş olanlar kendilerini kimin işe alacağını sordu.", en: "Some of the workers joined the course and started work on the river banks. The older ones asked who would still hire them.", de: "Ein Teil der Beschäftigten begann die Umschulung und arbeitet nun am Ufer. Die Älteren fragten, wer sie noch einstellen würde." },
          why: { tr: "Uluslararası Çalışma Örgütü’nün adil geçiş rehberi, çevre kararlarının yanına beceri eğitimini ve sosyal korumayı koyar. Önünde bir yol gören insan temiz nehri savunur, yalnız bırakılan insan fabrikayı geri ister.", en: "The International Labour Organization’s guidelines for a just transition put skills training and social protection alongside environmental decisions. People who see a way forward defend a clean river. People left alone want the factory back.", de: "Die Leitlinien der Internationalen Arbeitsorganisation für einen gerechten Übergang stellen Weiterbildung und soziale Absicherung neben Umweltentscheidungen. Wer eine Perspektive hat, verteidigt den sauberen Fluss. Wer allein gelassen wird, will die Fabrik zurück." }
        }
      },
      {
        text: { tr: "Arıtma Kurup Yeniden Aç", en: "Reopen It with a Treatment Unit", de: "Mit Kläranlage wieder öffnen" },
        effects: { budget: -30, happiness: +12, cleanliness: -5 },
        outcome: {
          what: { tr: "Kapı açıldı, bu kez arkasında bir arıtma ünitesi var. İşçilerin çoğu döndü, su ise fabrika kapalıyken olduğu kadar berrak değil.", en: "The gate opened again, this time with a treatment unit behind it. Most workers returned, but the water is not as clear as it was while the factory stood still.", de: "Das Tor ging wieder auf, diesmal mit einer Kläranlage dahinter. Die meisten kehrten zurück, doch das Wasser ist nicht so klar wie während des Stillstands." },
          why: { tr: "Arıtma kirliliği azaltır, sıfırlamaz. Temiz suyun bir kısmını verip karşılığında iş aldınız.", en: "Treatment lowers pollution, it does not bring it to zero. You gave up part of the clean water in return for jobs.", de: "Eine Kläranlage senkt die Verschmutzung, aber nicht auf null. Sie haben einen Teil des sauberen Wassers gegen Arbeitsplätze getauscht." }
        }
      },
      {
        text: { tr: "Kapı Kapalı Kalsın", en: "The Gate Stays Shut", de: "Das Tor bleibt zu" },
        effects: { budget: 0, happiness: -14, cleanliness: +5 },
        outcome: {
          what: { tr: "Nehir temiz kaldı. Çadırlar haftalarca kalkmadı, birkaç aile kasabadan taşındı.", en: "The river stayed clean. The tents stood for weeks, and a few families moved away.", de: "Der Fluss blieb sauber. Die Zelte standen wochenlang, einige Familien zogen weg." },
          why: { tr: "Temiz nehrin bedelini tek bir grup ödediğinde, o grup temizliğe karşı çıkar. İşçilerin ne olacağı bu yüzden çevre kararının parçasıdır.", en: "When one group alone pays for a clean river, that group turns against it. What happens to the workers is part of the environmental decision.", de: "Wenn eine einzige Gruppe für den sauberen Fluss bezahlt, wendet sie sich gegen ihn. Was aus den Beschäftigten wird, gehört deshalb zur Umweltentscheidung." }
        }
      }
    ]
  },
  {
    id: 'factory-downstream-taps',
    follows: { eventId: 'factory-waste', choices: [2], afterDays: 5 },
    title: { tr: "Aşağı Kasabanın Muslukları", en: "The Taps Downstream", de: "Die Wasserhähne flussabwärts" },
    description: { tr: "Zarfı aldınız ve fabrika nehre dökmeye devam etti. Aynı nehirden içme suyu alan aşağıdaki kasaba, numunelerinde kimyasal buldu.", en: "You took the envelope and the factory kept dumping. The town downstream draws its drinking water from the same river, and its samples now show chemicals.", de: "Sie nahmen den Umschlag, und die Fabrik leitete weiter ein. Die Stadt flussabwärts gewinnt ihr Trinkwasser aus demselben Fluss und findet jetzt Chemikalien in ihren Proben." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['water'] },
    sources: [
      { label: "DSÖ: içme suyu bilgi notu", url: 'https://www.who.int/en/news-room/fact-sheets/detail/drinking-water', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Boruyu Kapat, Kasabaya Tanker Gönder", en: "Seal the Pipe and Send Tankers", de: "Rohr verschließen und Tankwagen schicken" },
        effects: { budget: -95, happiness: +2, cleanliness: +12 },
        outcome: {
          what: { tr: "Boru mühürlendi, meydanlara tankerler geldi. Musluklar haftalar sonra açıldı, kimin ne zamandır bildiği sorusu ise kaldı.", en: "The pipe was sealed and tankers parked in the squares. The taps came back after weeks, and so did the question of who had known.", de: "Das Rohr wurde versiegelt, auf den Plätzen standen Tankwagen. Nach Wochen lief das Wasser wieder, doch die Frage blieb, wer davon gewusst hatte." },
          why: { tr: "Nehir, yukarıda ne dökülürse aşağı taşır. Dünya Sağlık Örgütü’ne göre kötü yönetilen kent, sanayi ve tarım atık suyu yüz milyonlarca insanın içme suyunu tehlikeli biçimde kirletiyor.", en: "A river carries down whatever is poured in upstream. According to the World Health Organization, badly managed urban, industrial and farm wastewater leaves the drinking water of hundreds of millions of people dangerously contaminated or chemically polluted.", de: "Ein Fluss trägt alles weiter, was oben hineingekippt wird. Laut Weltgesundheitsorganisation ist das Trinkwasser von Hunderten Millionen Menschen gefährlich verunreinigt, weil Abwasser aus Städten, Industrie und Landwirtschaft schlecht behandelt wird." }
        }
      },
      {
        text: { tr: "Kasabaya Ek Filtre Kur", en: "Add a Filter at the Town’s Waterworks", de: "Zusatzfilter im Wasserwerk einbauen" },
        effects: { budget: -70, happiness: +6, cleanliness: -4 },
        outcome: {
          what: { tr: "Musluk suyu yeniden temiz çıktı. Fabrika dökmeye devam ettiği için filtreler çabuk doldu, her değişimi siz ödediniz.", en: "The tap water came back clean. The factory kept dumping, so the filters clogged quickly and you paid for every new one.", de: "Das Leitungswasser war wieder sauber. Die Fabrik leitete weiter ein, die Filter waren schnell voll, und jeden neuen bezahlten Sie." },
          why: { tr: "Hattın sonundaki filtre tek bir kasabanın suyunu temizler. Balıklar, tarlalar ve bir sonraki kasaba boruyla yaşamayı sürdürür.", en: "A filter at the end of the line cleans the water of one town. The fish, the fields and the next town go on living with the pipe.", de: "Ein Filter am Ende der Leitung reinigt das Wasser einer Stadt. Fische, Felder und die nächste Stadt leben weiter mit dem Rohr." }
        }
      },
      {
        text: { tr: "Numuneler Hatalı De", en: "Say the Samples Are Wrong", de: "Die Proben für falsch erklären" },
        effects: { budget: 0, happiness: -16, cleanliness: -8 },
        outcome: {
          what: { tr: "Kasaba numuneleri başka bir laboratuvara gönderdi, sonuç aynı çıktı. Bu kez iki rapor da gazetedeydi.", en: "The town sent its samples to another laboratory, and the result was the same. This time both reports were in the newspaper.", de: "Die Stadt ließ die Proben in einem anderen Labor prüfen, das Ergebnis war dasselbe. Diesmal standen beide Berichte in der Zeitung." },
          why: { tr: "Bir ölçümü inkâr etmek suyu değiştirmez. Yalnızca herkesin öğreneceği günü erteler, o güne kadar su içilmeye devam eder.", en: "Denying a measurement does not change the water. It only puts off the day everyone finds out, and until then people go on drinking it.", de: "Eine Messung abzustreiten ändert das Wasser nicht. Es verschiebt nur den Tag, an dem es alle erfahren, und bis dahin wird es weiter getrunken." }
        }
      }
    ]
  },
  {
    id: 'tourist-full-landfill',
    follows: { eventId: 'tourist-season', choices: [0], afterDays: 3 },
    title: { tr: "Oteller Gibi Çöplük de Doldu", en: "The Landfill Is as Full as the Hotels", de: "Die Deponie ist so voll wie die Hotels" },
    description: { tr: "Gelen herkesi kabul ettiniz, oteller doldu. Çöplük de doldu: sezonun çöpü sığmıyor, kamyonlar kapıda sıra bekliyor.", en: "You welcomed everyone who came, and the hotels filled up. So did the landfill: the season’s rubbish no longer fits, and the trucks are queuing at the gate.", de: "Sie haben alle willkommen geheißen, und die Hotels wurden voll. Die Deponie auch: Der Müll der Saison passt nicht mehr hinein, und die Lastwagen stauen sich vor dem Tor." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste'] },
    sources: [
      { label: "Interreg Europe: Balear Adaları’nın sürdürülebilir turizm vergisi", url: 'https://interregeurope.eu/good-practices/sustainable-tourism-tax', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Konaklamaya Küçük Bir Vergi Koy", en: "Put a Small Tax on Overnight Stays", de: "Kleine Übernachtungssteuer einführen" },
        effects: { budget: +20, happiness: -7, cleanliness: +8 },
        outcome: {
          what: { tr: "Otelciler söylendi, misafirlerin çoğu farkına varmadı. Gelen parayla ek kamyon ve ayrıştırma kutusu alındı.", en: "Hotel owners grumbled, and most guests hardly noticed. The money paid for extra trucks and sorting bins.", de: "Die Hoteliers murrten, die meisten Gäste merkten es kaum. Das Geld floss in zusätzliche Lastwagen und Sortierbehälter." },
          why: { tr: "Balear Adaları böyle yapıyor: otellerde ve kruvaziyer gemilerinde kalanlar vergi ödüyor, para çevre koruma ve su projelerine gidiyor. Masraf, çöpü çıkarana geçiyor.", en: "The Balearic Islands do this: people staying in hotels and on cruise ships pay a tax, and the money goes to environmental protection and water projects, among others. The cost moves to those who make the rubbish.", de: "Die Balearen machen es so: Wer im Hotel oder auf einem Kreuzfahrtschiff übernachtet, zahlt eine Steuer, die unter anderem in Umweltschutz und Wasserprojekte fließt. Die Kosten tragen dann die, die den Müll verursachen." }
        }
      },
      {
        text: { tr: "Ayrıştırma Hattı Kur", en: "Build a Sorting Line", de: "Eine Sortieranlage bauen" },
        effects: { budget: -70, happiness: +1, cleanliness: +12 },
        outcome: {
          what: { tr: "Çöpün bir kısmı kâğıt, cam ve komposta ayrıldı, kamyon kuyruğu kısaldı. Hattın masrafını bölge halkı ödedi.", en: "Part of the rubbish was separated into paper, glass and compost, and the queue of trucks got shorter. The people who live here paid for the line.", de: "Ein Teil des Mülls wurde in Papier, Glas und Kompost getrennt, und die Schlange wurde kürzer. Bezahlt haben die Anlage die Menschen, die hier wohnen." },
          why: { tr: "Çöplüğe girmeyen her torba, çöplüğün ömrünü uzatır. Ama ayrıştırma çöpü azaltmaz, yalnızca bir kısmını yeniden kullanılır hâle getirir.", en: "Every bag that does not go to landfill makes the landfill last longer. But sorting does not reduce rubbish, it only makes part of it usable again.", de: "Jeder Sack, der nicht auf die Deponie kommt, verlängert ihre Lebensdauer. Sortieren verringert den Müll aber nicht, es macht nur einen Teil wieder nutzbar." }
        }
      },
      {
        text: { tr: "Eski Taş Ocağına Dök", en: "Tip It into the Old Quarry", de: "In den alten Steinbruch kippen" },
        effects: { budget: 0, happiness: +3, cleanliness: -14 },
        outcome: {
          what: { tr: "Kamyonlar aynı gün boşaldı, kimse sıra beklemedi. İlk yağmurdan sonra yığının altından koyu bir su sızdı.", en: "The trucks were emptied the same day and nobody had to queue. After the first rain, dark water seeped out from under the pile.", de: "Die Lastwagen waren noch am selben Tag leer, niemand musste warten. Nach dem ersten Regen sickerte dunkles Wasser unter dem Haufen hervor." },
          why: { tr: "Çöpün içinden geçen yağmur, içindekileri alıp toprağa ve yeraltı suyuna taşır. Düzenli depolama sahasının tabanı bu yüzden yalıtılır, taş ocağının tabanında ise hiçbir şey yoktur.", en: "Rain that runs through rubbish picks up what is in it and carries it into the soil and the groundwater. That is why a proper landfill has a sealed floor. A quarry has none.", de: "Regen, der durch Müll läuft, nimmt Stoffe daraus mit und trägt sie in Boden und Grundwasser. Eine ordentliche Deponie hat deshalb eine dichte Sohle. Ein Steinbruch hat keine." }
        }
      }
    ]
  },
  {
    id: 'tourist-everyone-wants-in',
    follows: { eventId: 'tourist-season', choices: [1], afterDays: 4 },
    title: { tr: "Artık Herkes Gelmek İstiyor", en: "Now Everyone Wants In", de: "Jetzt wollen alle herein" },
    description: { tr: "Koyduğunuz ziyaretçi kotası yöreyi sakin ve temiz tuttu. Bu duyuldu: tur şirketleri sınırı yükseltmeniz için iyi para öneriyor.", en: "Your visitor quota kept the place quiet and clean. Word has got around: tour companies are offering good money if you raise the limit.", de: "Ihre Besucherquote hat den Ort ruhig und sauber gehalten. Das hat sich herumgesprochen: Reiseveranstalter bieten gutes Geld, wenn Sie die Grenze anheben." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['landuse'] },
    sources: [
      { label: "VisasNews: Butan’ın gecelik 100 dolarlık sürdürülebilir kalkınma ücreti", url: 'https://visasnews.com/en/bhutan-extends-50-tourist-fee-discount-through-2029/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kota Kalsın, Giriş Ücreti Artsın", en: "Keep the Quota, Raise the Fee", de: "Quote behalten, Gebühr erhöhen" },
        effects: { budget: +40, happiness: -7, cleanliness: +4 },
        outcome: {
          what: { tr: "Gelen sayısı değişmedi, her biri daha çok ödedi. Bazı aileler artık buraya yalnızca zenginlerin gelebildiğini söyledi.", en: "The number of visitors stayed the same and each one paid more. Some families said that only the rich can afford to come now.", de: "Die Zahl der Gäste blieb gleich, und jeder zahlte mehr. Manche Familien sagten, jetzt könnten nur noch Reiche kommen." },
          why: { tr: "Butan ziyaretçilerden gecelik 100 dolar alıyor, bu para kamu hizmetlerine ve doğa korumaya da gidiyor. Yüksek fiyat yeri korur ama kimin girebileceğini de seçer.", en: "Bhutan charges visitors 100 dollars a night, and the money helps to pay for public services and nature conservation. A high price protects the place, but it also decides who gets in.", de: "Bhutan verlangt von Gästen 100 Dollar pro Nacht, und das Geld hilft, öffentliche Dienste und Naturschutz zu bezahlen. Ein hoher Preis schützt den Ort, entscheidet aber auch, wer hineinkommt." }
        }
      },
      {
        text: { tr: "Ek Kotayı Yalnız Sakin Aylara Aç", en: "Allow More Only in the Quiet Months", de: "Mehr Gäste nur in der Nebensaison" },
        effects: { budget: -10, happiness: +7, cleanliness: +1 },
        outcome: {
          what: { tr: "Fazladan gelenler yoğun sezon dışında ağırlandı. Lokantalar çalışanlarını kışın da işte tuttu.", en: "The extra visitors came outside the high season. Restaurants kept their staff through the winter.", de: "Die zusätzlichen Gäste kamen außerhalb der Hochsaison. Restaurants behielten ihr Personal auch im Winter." },
          why: { tr: "Suyu, çöpü ve yolu zorlayan, yılın toplamı değil en kalabalık günüdür. Aynı sayıda insan yıla yayılınca daha az iz bırakır.", en: "Water, waste and roads are strained by the busiest day, not by the total for the year. The same number of people leaves less of a mark when spread over twelve months.", de: "Wasser, Müllabfuhr und Straßen leiden unter dem vollsten Tag, nicht unter der Jahressumme. Über das Jahr verteilt hinterlassen gleich viele Menschen weniger Spuren." }
        }
      },
      {
        text: { tr: "Kotayı İkiye Katla", en: "Double the Quota", de: "Die Quote verdoppeln" },
        dirty: false,
        effects: { budget: +70, happiness: +4, cleanliness: -13 },
        outcome: {
          what: { tr: "Otobüsler arka arkaya geldi, kasa doldu. Sahilin ve patikaların çöpü akşama kadar toplanamadı.", en: "The coaches came one after another and the till filled up. By evening, the litter on the paths had still not been collected.", de: "Ein Bus nach dem anderen kam, und die Kasse füllte sich. Am Abend lag der Müll noch immer auf den Wegen." },
          why: { tr: "İnsanlar buraya sakin ve temiz olduğu için gelmek istiyordu. Sınırı kaldıran, sattığı şeyi de tüketmeye başlar.", en: "People wanted to come because the place was quiet and clean. Whoever lifts the limit starts to use up the very thing they are selling.", de: "Die Leute wollten kommen, weil es ruhig und sauber war. Wer die Grenze aufhebt, verbraucht genau das, was er verkauft." }
        }
      }
    ]
  },
  {
    id: 'fire-growing-undergrowth',
    follows: { eventId: 'forest-fire-risk', choices: [0], afterDays: 3 },
    title: { tr: "Kulelerin Altında Biriken Çalı", en: "The Brush Below the Towers", de: "Das Gestrüpp unter den Türmen" },
    description: { tr: "Kurduğunuz kuleler her yangını erkenden yakalıyor. Ormancılar yine de tedirgin: hiçbir şey yanmadıkça ağaçların altında kuru çalı ve dal birikiyor.", en: "The towers you built catch every fire early. The foresters are uneasy all the same: with nothing burning, dry brush and branches keep piling up under the trees.", de: "Ihre Wachtürme entdecken jeden Brand früh. Die Förster sind trotzdem beunruhigt: Weil nichts mehr brennt, sammeln sich unter den Bäumen trockenes Gestrüpp und Äste." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['hazard', 'biodiversity'] },
    sources: [
      { label: "Nature Communications: yangın söndürmek yangınları şiddetlendiriyor (2024)", url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10963776', status: 'verified' },
      { label: "Avrupa Çevre Ajansı: yangına dayanıklı ormanlar için doğa temelli çözümler", url: 'https://www.eea.europa.eu/en/analysis/publications/nature-based-solutions-for-fire-resilient-european-forests', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Serin Havada Kontrollü Yak", en: "Burn Small Strips in Cool Weather", de: "Bei kühlem Wetter kontrolliert abbrennen" },
        effects: { budget: -25, happiness: -8, cleanliness: +11 },
        outcome: {
          what: { tr: "Ekipler dar şeritleri gözetim altında yaktı, duman kokusu günlerce şikâyet konusu oldu. Çamların altı artık neredeyse boş.", en: "Crews burned narrow strips under supervision, and people complained about the smell of smoke for days. The ground under the pines is now almost bare.", de: "Die Trupps brannten schmale Streifen unter Aufsicht ab, und tagelang beschwerten sich Leute über den Rauch. Unter den Kiefern ist der Boden jetzt fast leer." },
          why: { tr: "2024’te yayımlanan bir araştırma buna “söndürme paradoksu” diyor: bugün bir yangını söndürmek, gelecekteki yangınları söndürmeyi zorlaştırır. Çünkü yanmayan alanda yakıt birikir.", en: "A study published in 2024 calls this the fire suppression paradox: by putting out a fire today, we make fires harder to put out in the future. Where nothing burns, fuel builds up.", de: "Eine 2024 veröffentlichte Studie nennt das Löschparadox: Wer heute ein Feuer löscht, macht künftige Feuer schwerer löschbar. Denn wo nichts brennt, sammelt sich Brennmaterial." }
        }
      },
      {
        text: { tr: "Keçi ve Çoban Getir", en: "Bring In Goats and Shepherds", de: "Ziegen und Hirten holen" },
        effects: { budget: -30, happiness: +7, cleanliness: +6 },
        outcome: {
          what: { tr: "Sürüler yol kenarlarındaki ve köy çevresindeki çalıyı yedi. Her yamaca çıkamıyorlar, çobanlar da yıllık sözleşme istiyor.", en: "The herds ate the brush along the roads and around the villages. They cannot reach every slope, and the shepherds want a yearly contract.", de: "Die Herden fraßen das Gestrüpp an den Straßen und rund um die Dörfer. Jeden Hang erreichen sie nicht, und die Hirten wollen einen Jahresvertrag." },
          why: { tr: "Avrupa Çevre Ajansı, ormandaki yakıtı azaltmanın yolları arasında otlatmayı da sayıyor. Daha az yakıt, daha alçak ve daha yavaş bir yangın demektir.", en: "The European Environment Agency lists grazing among the ways to reduce the fuel in a forest. Less fuel means a lower, slower fire.", de: "Die Europäische Umweltagentur zählt Beweidung zu den Wegen, das Brennmaterial im Wald zu verringern. Weniger Brennmaterial bedeutet ein niedrigeres, langsameres Feuer." }
        }
      },
      {
        text: { tr: "Kuleler Yeter", en: "The Towers Are Enough", de: "Die Türme reichen" },
        effects: { budget: 0, happiness: +3, cleanliness: -10 },
        outcome: {
          what: { tr: "Küçük yangınlar yine dakikalar içinde söndürüldü. Rüzgârlı bir günde biri elden kaçtı ve öncekilerin hepsinden daha sert yandı.", en: "The small fires were put out within minutes, as before. On a windy day one got away and burned harder than any before it.", de: "Die kleinen Feuer waren wie immer in Minuten gelöscht. An einem windigen Tag entkam eines und brannte heftiger als alle zuvor." },
          why: { tr: "Kolay yangınlar söndürülünce geriye en zor havada çıkanlar kalır. Biriken yakıt ve sert rüzgâr aynı yangında buluşur.", en: "When the easy fires are put out, the ones left are those that start in the worst weather. Piled-up fuel and strong wind then meet in the same fire.", de: "Sind die leichten Feuer gelöscht, bleiben die übrig, die beim schlimmsten Wetter entstehen. Dann treffen angesammeltes Brennmaterial und starker Wind in einem Feuer zusammen." }
        }
      }
    ]
  },
  {
    id: 'fire-bare-slope',
    follows: { eventId: 'forest-fire-risk', choices: [1], afterDays: 3 },
    title: { tr: "Yanan Yamaç ve Yağmur", en: "Rain on the Burned Slope", de: "Regen auf dem verbrannten Hang" },
    description: { tr: "Yangına bütçe ayırmadınız ve bir yamaç kül oldu. Şimdi çıplak yamacın üstünde bulutlar toplanıyor, hemen altında bir köy var.", en: "You set no money aside for fires and a hillside burned to ash. Now clouds are gathering above the bare slope, and right below it there is a village.", de: "Sie haben kein Geld für den Brandschutz eingeplant, und ein Hang verbrannte. Nun ziehen Wolken über dem kahlen Hang auf, und direkt darunter liegt ein Dorf." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['hazard', 'soil'] },
    sources: [
      { label: "USGS: orman yangını sonrası moloz akıntıları", url: 'https://ca.water.usgs.gov/wildfires/wildfires-debris-flow.html', status: 'verified' },
      { label: "ABD Orman Servisi: yanan yamaçlarda malç denemeleri (2013)", url: 'https://research.fs.usda.gov/treesearch/43349', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Yamacı Saman ve Odunla Ört", en: "Cover the Slope with Straw and Wood", de: "Den Hang mit Stroh und Holz abdecken" },
        effects: { budget: -75, happiness: -2, cleanliness: +12 },
        outcome: {
          what: { tr: "Gönüllüler yağmurdan önce saman serdi. Yine biraz çamur indi ama son bahçenin önünde durdu.", en: "Volunteers spread straw before the rain came. Some mud still slid down, but it stopped at the last garden.", de: "Freiwillige verteilten vor dem Regen Stroh. Etwas Schlamm kam trotzdem herunter, blieb aber vor dem letzten Garten liegen." },
          why: { tr: "Yanan toprak suyu daha yavaş emer, yağmur yüzeyden akar ve toprağı götürür. ABD’deki yamaç denemelerinde malç, örtülü alanı hemen yüzde 60’ın üstüne çıkardı ve örtü arttıkça erozyon azaldı.", en: "Burned soil takes in water more slowly, so rain runs off and carries the soil with it. In trials on burned slopes in the US, mulch raised ground cover above 60 percent at once, and more cover meant less erosion.", de: "Verbrannter Boden nimmt Wasser langsamer auf, der Regen läuft ab und reißt Erde mit. Bei Versuchen an verbrannten Hängen in den USA lag die Bodenbedeckung mit Mulch sofort über 60 Prozent, und mehr Bedeckung hieß weniger Erosion." }
        }
      },
      {
        text: { tr: "Köyü Bir Geceliğine Boşalt", en: "Evacuate the Village for the Night", de: "Das Dorf für die Nacht räumen" },
        effects: { budget: -40, happiness: +5, cleanliness: -6 },
        outcome: {
          what: { tr: "Herkes okulun spor salonunda uyudu, kimseye bir şey olmadı. Sabah sokak ve iki bahçe çamur altındaydı.", en: "Everyone slept in the school gym, and nobody was hurt. In the morning the street and two gardens were under mud.", de: "Alle schliefen in der Turnhalle, niemand wurde verletzt. Am Morgen lagen die Straße und zwei Gärten unter Schlamm." },
          why: { tr: "ABD Jeoloji Araştırmaları Kurumu’na göre Güney Kaliforniya’da yarım saatte 7 milimetre yağmur bile yanmış arazide moloz akıntısı başlattı. Boşaltmak insanı korur, toprağı korumaz.", en: "According to the US Geological Survey, as little as 7 millimetres of rain in half an hour has set off debris flows in southern California. Evacuating protects people, not the soil.", de: "Laut der US-Geologiebehörde haben in Südkalifornien schon 7 Millimeter Regen in einer halben Stunde Schlammlawinen ausgelöst. Eine Räumung schützt die Menschen, nicht den Boden." }
        }
      },
      {
        text: { tr: "Önce Yağsın, Sonra Bakarız", en: "Wait and See If It Rains", de: "Abwarten, ob es regnet" },
        effects: { budget: 0, happiness: -15, cleanliness: -10 },
        outcome: {
          what: { tr: "Yağdı. Çamur gece ilk evlere ulaştı, insanlar bodrumlarını kürekle boşalttı.", en: "It rained. The mud reached the first houses in the night, and people dug out their cellars with shovels.", de: "Es regnete. In der Nacht erreichte der Schlamm die ersten Häuser, und die Leute schaufelten ihre Keller frei." },
          why: { tr: "En büyük akıntıların bir kısmı yangından sonraki ilk yağış mevsiminde olur. Beklemek, yamacın hâlâ örtülebileceği günleri harcar.", en: "Some of the largest debris flows happen in the first rainy season after a fire. Waiting uses up the days in which the slope could still be covered.", de: "Einige der größten Schlammlawinen passieren in der ersten Regenzeit nach dem Brand. Wer wartet, verbraucht die Tage, in denen man den Hang noch abdecken könnte." }
        }
      }
    ]
  },
  {
    id: 'solar-noon-surplus',
    follows: { eventId: 'solar-incentive', choices: [1], afterDays: 5 },
    title: { tr: "Öğlen Fazla, Akşam Eksik", en: "Too Much at Noon, Too Little at Night", de: "Mittags zu viel, abends zu wenig" },
    description: { tr: "Çatılara ve çorak araziye kurduğunuz panellerin hepsi öğlen üretiyor. Eski şebeke bu kadarını taşıyamıyor, güneşli günlerde bir kısmı kapatılıyor.", en: "The panels you put on roofs and barren land all produce at noon. The old grid cannot carry that much, so on sunny days some of them are switched off.", de: "Ihre Module auf Dächern und Brachflächen liefern alle mittags Strom. So viel schafft das alte Netz nicht, an sonnigen Tagen werden einige abgeschaltet." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['energy'] },
    sources: [
      { label: "Uluslararası Enerji Ajansı: şebekeler zayıf halka olabilir (2023)", url: 'https://www.iea.org/news/lack-of-ambition-and-attention-risks-making-electricity-grids-the-weak-link-in-clean-energy-transitions', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Mahalle Bataryaları Kur", en: "Build Neighbourhood Batteries", de: "Quartiersspeicher bauen" },
        effects: { budget: -60, happiness: +3, cleanliness: +10 },
        outcome: {
          what: { tr: "Öğlenin elektriği artık akşamın lambasını yakıyor. Bataryalar pahalıydı ve bir gün yenilenmeleri gerekecek.", en: "The noon power now lights the evening lamps. The batteries were expensive, and one day they will have to be replaced.", de: "Der Mittagsstrom brennt jetzt in den Abendlampen. Die Speicher waren teuer und müssen eines Tages ersetzt werden." },
          why: { tr: "Güneş öğlen tepeye çıkar, insanlar ışığı akşam açar. Kablo elektriği bir yerden başka yere, batarya ise bir saatten başka saate taşır.", en: "The sun peaks at noon, but people switch on the lights in the evening. Cables move power from place to place. Batteries move it from hour to hour.", de: "Die Sonne steht mittags am höchsten, das Licht schalten die Menschen abends ein. Kabel bringen Strom von Ort zu Ort, Speicher von Stunde zu Stunde." }
        }
      },
      {
        text: { tr: "Kabloları Güçlendir", en: "Strengthen the Cables", de: "Die Kabel verstärken" },
        effects: { budget: -35, happiness: -7, cleanliness: +8 },
        outcome: {
          what: { tr: "Sokaklar haftalarca kazıldı, sürücüler söylendi. Sonunda paneller kapatılmadan çalışabildi.", en: "Streets were dug up for weeks and drivers grumbled. In the end, the panels could run without being switched off.", de: "Wochenlang waren Straßen aufgerissen, und die Autofahrer schimpften. Am Ende konnten die Module ohne Abschaltung laufen." },
          why: { tr: "Panel kurmak hızlı, şebeke kurmak yavaştır. Uluslararası Enerji Ajansı 2023’te, bağlantı bekleyen 1.500 gigavatlık ileri aşamada yenilenebilir proje saydı.", en: "Putting up panels is quick, building a grid is slow. In 2023 the International Energy Agency counted 1,500 gigawatts of renewable projects at an advanced stage that were still waiting for a grid connection.", de: "Module sind schnell montiert, Netze wachsen langsam. Die Internationale Energieagentur zählte 2023 weit fortgeschrittene Ökostromprojekte mit 1.500 Gigawatt, die noch auf einen Netzanschluss warteten." }
        }
      },
      {
        text: { tr: "Öğlen Elektriğini Ucuzlat", en: "Make Noon Power Cheaper", de: "Mittagsstrom billiger machen" },
        effects: { budget: -20, happiness: +7, cleanliness: +2 },
        outcome: {
          what: { tr: "Çamaşır makineleri öğlen çalışmaya başladı. Evde olmayanlar yararlanamadı, fazlanın kalanı yine boşa gitti.", en: "Washing machines began to run at midday. People who are not at home got nothing out of it, and the rest of the surplus was still lost.", de: "Die Waschmaschinen liefen nun mittags. Wer nicht zu Hause ist, hatte nichts davon, und der Rest des Überschusses ging weiter verloren." },
          why: { tr: "Tüketimi güneşin saatine kaydırmak en ucuz bataryadır. Ama ancak insanların gününü değiştirebildiği kadar işe yarar.", en: "Moving consumption to the sunny hours is the cheapest battery there is. But it only works as far as people can rearrange their day.", de: "Verbrauch in die Sonnenstunden zu verschieben ist der billigste Speicher. Er reicht aber nur so weit, wie Menschen ihren Tag umstellen können." }
        }
      }
    ]
  },
  {
    id: 'solar-next-door',
    follows: { eventId: 'solar-incentive', choices: [2], afterDays: 5 },
    title: { tr: "Hibe Komşuya Gitti", en: "The Grant Went Next Door", de: "Der Zuschuss ging an die Nachbarn" },
    description: { tr: "Geri çevirdiğiniz güneş hibesini komşu bölge aldı. Onların panelleri çalışıyor ve size elektrik satmayı öneriyorlar. Burada eski santralin bacası hâlâ tütüyor.", en: "The region next door took the solar grant you turned down. Their panels are running, and they are offering to sell you power. Here, the chimney of the old plant is still smoking.", de: "Den Solarzuschuss, den Sie abgelehnt haben, bekam die Nachbarregion. Deren Module laufen, und sie bietet Ihnen Strom an. Hier raucht noch immer der Schornstein des alten Kraftwerks." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['energy', 'air'] },
    sources: [
      { label: "IRENA: yeni yenilenebilir projelerin %91’i fosil seçeneklerden ucuz (2025)", url: 'https://www.irena.org/News/pressreleases/2025/Jul/91-Percent-of-New-Renewable-Projects-Now-Cheaper-Than-Fossil-Fuels-Alternatives', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Hibesiz Kendi Panellerini Kur", en: "Build Our Own Without the Grant", de: "Ohne Zuschuss selbst bauen" },
        effects: { budget: -100, happiness: -3, cleanliness: +12 },
        outcome: {
          what: { tr: "İlk paneller kamu binalarının çatısına, hazineden ödenerek kondu. Halk hibenin neden geri çevrildiğini sordu.", en: "The first panels went up on public roofs, paid for by the treasury. People asked why the grant had been turned away.", de: "Die ersten Module kamen auf öffentliche Dächer, bezahlt aus der Staatskasse. Die Leute fragten, warum der Zuschuss abgelehnt worden war." },
          why: { tr: "IRENA’ya göre 2024’te devreye giren yeni yenilenebilir projelerin yüzde 91’i, yeni fosil yakıtlı seçeneklerin hepsinden ucuzdu. Hibe gitti ama hesap hâlâ tutuyor, yalnızca daha yavaş.", en: "According to IRENA, 91 percent of the renewable projects that started up in 2024 were cheaper than any new fossil alternative. The grant is gone, but the sum still works out, only more slowly.", de: "Laut IRENA waren 91 Prozent der 2024 in Betrieb genommenen Ökostromprojekte günstiger als jede neue fossile Alternative. Der Zuschuss ist weg, doch die Rechnung geht trotzdem auf, nur langsamer." }
        }
      },
      {
        text: { tr: "Elektriği Komşudan Al", en: "Buy Their Power", de: "Den Strom dort kaufen" },
        effects: { budget: -50, happiness: +2, cleanliness: +7 },
        outcome: {
          what: { tr: "Eski santralin bir kazanı söndürüldü. Her ay giden fatura, kazancı ve işleri de yanında götürdü.", en: "One boiler of the old plant was shut down. The bill that goes out every month takes the income and the jobs with it.", de: "Ein Kessel des alten Kraftwerks wurde abgeschaltet. Mit der monatlichen Rechnung gehen auch Einnahmen und Arbeitsplätze zu den Nachbarn." },
          why: { tr: "Elektriği kim üretirse üretsin, sönen kazan havayı temizler. Ama panel kiminse gelir de onundur.", en: "Whoever makes the power, a boiler that goes out cleans the air. But the income belongs to whoever owns the panels.", de: "Ein abgeschalteter Kessel macht die Luft sauberer, egal wer den Strom erzeugt. Die Einnahmen gehören aber dem, dem die Module gehören." }
        }
      },
      {
        text: { tr: "Eski Santralle Devam Et", en: "Stay with the Old Plant", de: "Beim alten Kraftwerk bleiben" },
        effects: { budget: 0, happiness: -8, cleanliness: -10 },
        outcome: {
          what: { tr: "Kâğıt üzerinde hiçbir şey değişmedi. Duman da yakıt faturası da kaldı.", en: "Nothing changed on paper. The smoke stayed, and so did the fuel bill.", de: "Auf dem Papier änderte sich nichts. Der Rauch blieb, die Brennstoffrechnung auch." },
          why: { tr: "Bir teklifi reddetmek bedava görünür, çünkü bedeli ayrı bir yerde birikir. Burada yakıt parası ve kirli hava olarak birikiyor.", en: "Turning down an offer looks free because the cost piles up somewhere else. Here it piles up as fuel money and dirty air.", de: "Ein Angebot abzulehnen wirkt kostenlos, weil sich der Preis woanders ansammelt. Hier sind es Brennstoffkosten und schlechte Luft." }
        }
      }
    ]
  },
  {
    id: 'ewaste-idle-belts',
    follows: { eventId: 'ewaste-dump', choices: [0], afterDays: 5 },
    title: { tr: "Tesis Açık, Bantlar Boş", en: "The Plant Is Open, the Belts Are Empty", de: "Die Anlage läuft, die Bänder sind leer" },
    description: { tr: "Kurduğunuz elektronik atık tesisi açıldı ama bantların yarısı duruyor. Eski cihazları sokak toplayıcıları kapıda nakit ödeyip alıyor, kabloları da eski deponun arkasında yakıyor.", en: "The e-waste plant you built is open, but half its belts stand still. Street collectors pay cash for old devices at the door and burn the cables behind the old depot.", de: "Ihre Anlage für Elektroschrott ist offen, aber die Hälfte der Bänder steht still. Straßensammler kaufen alte Geräte bar an der Haustür und verbrennen die Kabel hinter dem alten Depot." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste', 'air'] },
    sources: [
      { label: "UNITAR: Küresel E-atık İzleme Raporu 2024", url: 'https://unitar.org/about/news-stories/press/global-e-waste-monitor-2024-electronic-waste-rising-five-times-faster-documented-e-waste-recycling', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Toplayıcıları Tesiste İşe Al", en: "Hire the Collectors", de: "Die Sammler einstellen" },
        effects: { budget: -40, happiness: +9, cleanliness: +8 },
        outcome: {
          what: { tr: "Toplayıcılar eldiven, maaş ve düzenli bir güzergâh aldı. Birkaçı kendi başına çalışmayı sürdürdü.", en: "The collectors got gloves, a wage and a fixed route. A few preferred to go on working for themselves.", de: "Die Sammler bekamen Handschuhe, Lohn und eine feste Route. Einige arbeiteten lieber weiter auf eigene Rechnung." },
          why: { tr: "2022’de dünyadaki elektronik atığın yalnızca yüzde 22,3’ünün usulünce toplanıp geri dönüştürüldüğü belgelendi. Her kapıyı bilen toplayıcılardır, tesisin makineler kadar onlara da ihtiyacı var.", en: "In 2022 only 22.3 percent of the world’s e-waste was documented as properly collected and recycled. The collectors know every door, and the plant needs them as much as it needs its machines.", de: "2022 wurden weltweit nur 22,3 Prozent des Elektroschrotts nachweislich ordentlich gesammelt und recycelt. Die Sammler kennen jede Tür, und die Anlage braucht sie ebenso wie ihre Maschinen." }
        }
      },
      {
        text: { tr: "Cihazlara Depozito Koy", en: "Put a Deposit on Devices", de: "Pfand auf Geräte einführen" },
        effects: { budget: -25, happiness: -7, cleanliness: +12 },
        outcome: {
          what: { tr: "Yeni cihazlar biraz pahalandı, eskisini getiren parasını geri aldı. Çekmecelerde unutulmuş telefonlar tesise aktı.", en: "New devices got a little dearer, and whoever brought back an old one got the money back. Forgotten phones streamed out of the drawers and into the plant.", de: "Neue Geräte wurden etwas teurer, und wer ein altes zurückbrachte, bekam das Geld wieder. Vergessene Handys wanderten aus den Schubladen in die Anlage." },
          why: { tr: "Üstünde para yazan şey çöpe atılmaz. Depozito, ödülü hurdacıdan alıp cihazı geri getiren kişiye verir.", en: "Nobody throws away something with money on it. A deposit takes the reward from the scrap dealer and gives it to the person who brings the device back.", de: "Was Geld wert ist, wirft niemand weg. Das Pfand nimmt den Lohn vom Schrotthändler und gibt ihn der Person, die das Gerät zurückbringt." }
        }
      },
      {
        text: { tr: "Bantları Başka Yerin Atığıyla Doldur", en: "Fill the Belts with Waste from Elsewhere", de: "Die Bänder mit fremdem Abfall füllen" },
        effects: { budget: +35, happiness: -6, cleanliness: -9 },
        outcome: {
          what: { tr: "Dışarıdan gelen kamyonlar tesisi doldurdu ve iyi ödedi. Geri kazanılamayan kısım ise burada kaldı.", en: "Trucks from elsewhere filled the plant and paid well. What could not be recovered stayed here.", de: "Lastwagen von auswärts füllten die Anlage und zahlten gut. Was sich nicht verwerten ließ, blieb hier." },
          why: { tr: "Her yükün sonunda kimsenin istemediği bir artık kalır. Başkasının atığını almak, parayla birlikte o artığı da getirir.", en: "Every load leaves a remainder that nobody wants. Taking in other people’s waste brings that remainder along with the money.", de: "Von jeder Ladung bleibt ein Rest, den niemand will. Wer fremden Abfall annimmt, bekommt mit dem Geld auch diesen Rest." }
        }
      }
    ]
  },
  {
    id: 'ewaste-online-sellers',
    follows: { eventId: 'ewaste-dump', choices: [2], afterDays: 5 },
    title: { tr: "Adresi Olmayan Satıcılar", en: "Sellers Without an Address", de: "Verkäufer ohne Adresse" },
    description: { tr: "Üreticiye eski cihazları geri alma zorunluluğu getirdiniz. Mahalledeki dükkânlar uyuyor. İnternetten ucuza alınan cihazların satıcısı ise burada yok, onları kimse geri almıyor.", en: "You made producers take old devices back. The local shops comply. But the sellers of cheap devices bought online have no address here, and nobody takes those back.", de: "Sie haben die Hersteller zur Rücknahme alter Geräte verpflichtet. Die Läden vor Ort halten sich daran. Doch wer billige Geräte im Internet verkauft, hat hier keine Adresse, und diese Geräte nimmt niemand zurück." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste'] },
    sources: [
      { label: "OECD: üretici sorumluluğu ve internet satışları (2019)", url: 'https://www.oecd.org/en/publications/2019/01/extended-producer-responsibility-epr-and-the-impact-of-online-sales_3475ee23.html', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Satış Platformunu Sorumlu Tut", en: "Make the Platforms Responsible", de: "Die Plattformen in die Pflicht nehmen" },
        effects: { budget: -20, happiness: -7, cleanliness: +11 },
        outcome: {
          what: { tr: "Platformlar satıcılarını kaydetmek ya da onların yerine ödemek zorunda kaldı. En ucuz ilanların bir kısmı kayboldu, alıcılar bunu fark etti.", en: "The platforms had to register their sellers or pay in their place. Some of the cheapest offers disappeared, and buyers noticed.", de: "Die Plattformen mussten ihre Verkäufer registrieren oder an deren Stelle zahlen. Einige der billigsten Angebote verschwanden, und das fiel den Käufern auf." },
          why: { tr: "OECD buna bedavacılık diyor: internetteki satıcıların çoğu zaman alıcının ülkesinde bir şirketi yok ve geri alma sistemine kayıtlı değiller. Platform, bulunabilen tek adrestir.", en: "The OECD calls this free-riding: online sellers often have no legal entity in the buyer’s country and are not registered with its take-back scheme. The platform is the one address that can be found.", de: "Die OECD nennt das Trittbrettfahren: Online-Verkäufer haben im Land der Käufer oft keine Firma und sind dort bei keinem Rücknahmesystem registriert. Die Plattform ist die einzige Adresse, die sich finden lässt." }
        }
      },
      {
        text: { tr: "Belediye Toplasın", en: "Let the Council Collect Them", de: "Die Kommune sammeln lassen" },
        effects: { budget: -50, happiness: +6, cleanliness: +7 },
        outcome: {
          what: { tr: "Mahallelere konan kutular her markayı kabul etti. Bu cihazlardan kazanan satıcılar faturayı hiç görmedi.", en: "The boxes put up in each neighbourhood took every brand. The sellers who had earned money on those devices never saw the bill.", de: "Die Behälter in den Vierteln nahmen jede Marke an. Die Verkäufer, die daran verdient hatten, sahen die Rechnung nie." },
          why: { tr: "Cihaz toplandı, yani toprak korundu. Ama masrafı kirleten değil herkes ödedi, bu yüzden daha dayanıklı cihaz yapmak için bir sebep oluşmadı.", en: "The devices were collected, so the soil was protected. But everyone paid instead of the polluter, so nobody gained a reason to build devices that last.", de: "Die Geräte wurden gesammelt, der Boden blieb geschützt. Doch gezahlt haben alle statt der Verursacher, und so hat niemand einen Grund, haltbarere Geräte zu bauen." }
        }
      },
      {
        text: { tr: "Dükkânları da Muaf Tut", en: "Exempt the Local Shops Too", de: "Auch die Läden befreien" },
        effects: { budget: +20, happiness: +4, cleanliness: -12 },
        outcome: {
          what: { tr: "Dükkân sahipleri rahatladı, rekabet yeniden eşitlendi. Eski cihazlar da yeniden çöp kutusuna döndü.", en: "The shopkeepers were relieved, and competition was even again. The old devices went back into the rubbish bin.", de: "Die Ladenbesitzer atmeten auf, der Wettbewerb war wieder gleich. Die alten Geräte landeten wieder in der Mülltonne." },
          why: { tr: "Yalnızca dürüst olanın uyduğu kural, dürüstlüğü cezalandırır. Kuralı herkes için kaldırmak adildir ama atık yeniden sahipsiz kalır.", en: "A rule that only the honest follow punishes honesty. Dropping it for everyone is fair, but then the waste belongs to nobody again.", de: "Eine Regel, die nur Ehrliche befolgen, bestraft Ehrlichkeit. Sie für alle abzuschaffen ist gerecht, aber dann gehört der Abfall wieder niemandem." }
        }
      }
    ]
  },
  {
    id: 'heat-glowing-asphalt',
    follows: { eventId: 'urban-heatwave', choices: [0], afterDays: 3 },
    title: { tr: "Salonlar Serin, Sokaklar Kızgın", en: "Cool Halls, Hot Streets", de: "Kühle Säle, heiße Straßen" },
    description: { tr: "Açtığınız soğuma merkezleri en sıcak saatlerde doldu. Şehir plancıları ise uyarıyor: salonlar tek bir sokağı bile serinletmiyor ve bir sonraki sıcak dalgası gelecek.", en: "The cooling centres you opened were full in the hottest hours. The city’s planners have a warning: the halls do not cool a single street, and the next heatwave will come.", de: "Ihre Kühlzentren waren in den heißesten Stunden voll. Die Stadtplaner warnen aber: Die Säle kühlen keine einzige Straße, und die nächste Hitzewelle kommt bestimmt." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['air', 'landuse'] },
    sources: [
      { label: "Avrupa Komisyonu: şehirlerde %30 ağaç örtüsü sıcak adası ölümlerini azaltabilir (2023)", url: 'https://environment.ec.europa.eu/news/increasing-tree-coverage-30-european-cities-could-reduce-deaths-linked-urban-heat-island-effect-2023-06-21_en', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "En Sıcak Sokaklara Ağaç Dik", en: "Plant Trees on the Hottest Streets", de: "Bäume in die heißesten Straßen pflanzen" },
        effects: { budget: -55, happiness: -3, cleanliness: +12 },
        outcome: {
          what: { tr: "Park yerlerinin bir kısmı fidanlara verildi, sürücüler itiraz etti. Gölgenin gelmesi yıllar alacak.", en: "Some parking spaces were given to saplings, and drivers objected. The shade will take years to arrive.", de: "Einige Parkplätze wichen jungen Bäumen, und die Autofahrer protestierten. Bis es Schatten gibt, dauert es Jahre." },
          why: { tr: "93 Avrupa şehrini inceleyen bir araştırmaya göre yüzde 30 ağaç örtüsü, kentsel ısı adasına bağlı ölümlerin yaklaşık yüzde 40’ını önleyebilirdi. Ağaç her gün çalışır ama önce büyümesi gerekir.", en: "A study of 93 European cities found that 30 percent tree cover could have prevented nearly 40 percent of the deaths linked to the urban heat island. A tree works every day, but it has to grow first.", de: "Laut einer Studie zu 93 europäischen Städten hätten 30 Prozent Baumbedeckung fast 40 Prozent der Todesfälle durch städtische Wärmeinseln verhindern können. Ein Baum wirkt jeden Tag, aber erst muss er wachsen." }
        }
      },
      {
        text: { tr: "Çatıları Beyaza Boya", en: "Paint the Roofs White", de: "Dächer weiß streichen" },
        effects: { budget: -25, happiness: +4, cleanliness: +5 },
        outcome: {
          what: { tr: "Gönüllüler okulun ve hastanenin çatısını bir hafta sonunda boyadı. Üst katlar serinledi, aşağıdaki sokak aynı kaldı.", en: "Volunteers painted the roofs of the school and the hospital in a weekend. The top floors got cooler, the street below did not.", de: "Freiwillige strichen die Dächer von Schule und Krankenhaus an einem Wochenende. Die oberen Stockwerke wurden kühler, die Straße darunter nicht." },
          why: { tr: "Beyaz yüzey güneşi geri yansıtır, koyu yüzey ısı olarak saklar. Hızlı ve ucuzdur ama gölge vermez.", en: "A white surface sends sunlight back, a dark one stores it as heat. It is quick and cheap, but it gives no shade.", de: "Eine weiße Fläche wirft Sonnenlicht zurück, eine dunkle speichert es als Wärme. Das geht schnell und günstig, spendet aber keinen Schatten." }
        }
      },
      {
        text: { tr: "Daha Çok Merkez Aç", en: "Open More Centres", de: "Mehr Kühlzentren öffnen" },
        effects: { budget: -35, happiness: +10, cleanliness: -5 },
        outcome: {
          what: { tr: "Yeni salonlar açıldı ve hemen doldu. Klimaların dış üniteleri sıcak havayı sokağa üfledi.", en: "New halls opened and filled at once. The outdoor units of their air conditioners blew hot air into the street.", de: "Neue Säle öffneten und waren sofort voll. Die Außengeräte der Klimaanlagen bliesen heiße Luft auf die Straße." },
          why: { tr: "Klima ısıyı yok etmez, içeriden dışarıya taşır ve bunun için elektrik harcar. İçerideki insanı korur, dışarıdaki sokağı ısıtır.", en: "Air conditioning does not destroy heat. It moves it from inside to outside and uses power to do so. It protects the people indoors and warms the street outdoors.", de: "Eine Klimaanlage vernichtet Wärme nicht, sie bringt sie mit Strom von drinnen nach draußen. Sie schützt die Menschen drinnen und heizt die Straße draußen auf." }
        }
      }
    ]
  },
  {
    id: 'heat-alone-at-home',
    follows: { eventId: 'urban-heatwave', choices: [1], afterDays: 3 },
    title: { tr: "Kapısını Kimsenin Çalmadığı Evler", en: "The Doors Nobody Knocked On", de: "Türen, an die niemand klopfte" },
    description: { tr: "Sıcak dalgasında herkesten elektrik tasarrufu istediniz. Hemşireler anlatıyor: yalnız yaşayan pek çok yaşlı klimasını kapatmış ve ne kadar kötüleştiğini kimseye söylememiş.", en: "In the heatwave you asked everyone to save power. Nurses now report that many older people living alone switched off their air conditioning and told nobody how unwell they felt.", de: "In der Hitzewelle haben Sie alle zum Stromsparen aufgerufen. Pflegekräfte berichten nun: Viele ältere Menschen, die allein leben, schalteten ihre Klimaanlage ab und sagten niemandem, wie schlecht es ihnen ging." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['hazard'] },
    sources: [
      { label: "DSÖ Avrupa: yaz sıcağı sağlığı nasıl etkiler (2025)", url: 'https://www.who.int/europe/news/item/23-06-2025-how-summer-heat-impacts-health-and-how-to--keepcool', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Kapı Kapı Ziyaret Başlat", en: "Start a Visiting Service", de: "Einen Besuchsdienst einrichten" },
        effects: { budget: -50, happiness: +12, cleanliness: 0 },
        outcome: {
          what: { tr: "Gönüllüler sıcak günlerde kapıları çalıyor ve telefon ediyor. Çoğu kişi en çok birinin sormasına seviniyor.", en: "Volunteers knock on doors and phone people on hot days. Most are simply glad that someone asks.", de: "Freiwillige klopfen an heißen Tagen an Türen und rufen an. Die meisten freuen sich einfach, dass jemand fragt." },
          why: { tr: "Yaşlanan vücut daha az terler ve ısısını daha zor ayarlar. Dünya Sağlık Örgütü sıcak günler için, zamanının çoğunu yalnız geçiren aile üyelerini, arkadaşları ve komşuları yoklamayı öneriyor.", en: "An ageing body sweats less and finds it harder to regulate its temperature. For hot days, the World Health Organization advises checking on family, friends and neighbours who spend much of their time alone.", de: "Ein alternder Körper schwitzt weniger und reguliert seine Temperatur schlechter. Die Weltgesundheitsorganisation rät, an heißen Tagen nach Verwandten, Freunden und Nachbarn zu sehen, die viel allein sind." }
        }
      },
      {
        text: { tr: "Evlerine Gölgelik ve Yalıtım Yap", en: "Fit Shutters and Insulation", de: "Rollläden und Dämmung einbauen" },
        effects: { budget: -95, happiness: +4, cleanliness: +10 },
        outcome: {
          what: { tr: "En sıcak dairelerden başlandı, panjurlar ve yalıtım takıldı. Liste bütçeden uzun, iş yavaş ilerliyor.", en: "Work began in the hottest flats, with shutters and insulation. The list is longer than the budget, and progress is slow.", de: "In den heißesten Wohnungen ging es los, mit Rollläden und Dämmung. Die Liste ist länger als das Budget, und es geht langsam voran." },
          why: { tr: "Kendi kendine serin kalan ev ne çağrıya ne klimaya ihtiyaç duyar. Hem elektriği hem insanı korur ama en pahalı yol budur.", en: "A home that stays cool by itself needs neither an appeal nor an air conditioner. It saves power and protects people, but it is the most expensive way.", de: "Eine Wohnung, die von selbst kühl bleibt, braucht weder Aufruf noch Klimaanlage. Das spart Strom und schützt Menschen, ist aber der teuerste Weg." }
        }
      },
      {
        text: { tr: "Daha İyi Bir Broşür Bas", en: "Print a Better Leaflet", de: "Ein besseres Faltblatt drucken" },
        effects: { budget: -5, happiness: -9, cleanliness: +4 },
        outcome: {
          what: { tr: "Broşür doğru ve anlaşılırdı. Asıl ulaşması gerekenler ilkini de okumamıştı.", en: "The leaflet was correct and easy to understand. The people it was meant for had not read the first one either.", de: "Das Faltblatt war richtig und gut verständlich. Die Menschen, für die es gedacht war, hatten schon das erste nicht gelesen." },
          why: { tr: "Bilgi en kolay, onu zaten arayana ulaşır. Yalnız kalan birine kâğıttan önce bir insan gerekir.", en: "Information most easily reaches those who are already looking for it. Someone who is alone needs a person before they need a piece of paper.", de: "Informationen erreichen am leichtesten die, die schon danach suchen. Wer allein ist, braucht zuerst einen Menschen und dann ein Blatt Papier." }
        }
      }
    ]
  },
  {
    id: 'microplastic-sludge',
    follows: { eventId: 'microplastic-water', choices: [0], afterDays: 5 },
    title: { tr: "Filtrede Kalan Nereye Gidiyor?", en: "Where Does the Filter’s Catch Go?", de: "Wohin mit dem, was im Filter bleibt?" },
    description: { tr: "Kurduğunuz filtreler plastik parçacıkları tutuyor. Tutulanlar arıtma çamurunda birikiyor, çiftçiler de bu çamuru ucuz gübre diye tarlaya seriyor.", en: "The filters you paid for are catching plastic particles. What they catch builds up in the treatment sludge, and farmers spread that sludge on their fields as cheap fertiliser.", de: "Ihre Filter halten Plastikteilchen zurück. Was hängen bleibt, sammelt sich im Klärschlamm, und den verteilen Bauern als billigen Dünger auf ihren Feldern." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['soil', 'waste'] },
    sources: [
      { label: "Cardiff Üniversitesi: Avrupa tarlaları mikroplastik deposu olabilir (2022)", url: 'https://www.cardiff.ac.uk/news/view/2623372-european-farmland-could-be-biggest-global-reservoir-of-microplastics,-study-suggests', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Çamuru Tarlaya Sermeyi Yasakla", en: "Stop Spreading It on Fields", de: "Das Ausbringen verbieten" },
        effects: { budget: -50, happiness: -7, cleanliness: +12 },
        outcome: {
          what: { tr: "Çamur kapalı bir tesise gitti. Gübre almak zorunda kalan çiftçiler faturayı size gönderdi.", en: "The sludge went to a closed facility. The farmers now had to buy fertiliser, and they sent you the bill.", de: "Der Schlamm kam in eine geschlossene Anlage. Die Bauern mussten Dünger kaufen und schickten Ihnen die Rechnung." },
          why: { tr: "Cardiff Üniversitesi araştırmacıları, bu yolla Avrupa topraklarına yılda 31 bin ile 42 bin ton arası mikroplastik ulaştığını tahmin ediyor. Filtre plastiği yok etmez, yerini değiştirir.", en: "Researchers at Cardiff University estimate that 31,000 to 42,000 tonnes of microplastics reach Europe’s soils this way every year. A filter does not make plastic vanish, it moves it.", de: "Forschende der Universität Cardiff schätzen, dass auf diesem Weg jedes Jahr 31.000 bis 42.000 Tonnen Mikroplastik in Europas Böden gelangen. Ein Filter lässt Plastik nicht verschwinden, er verlagert es." }
        }
      },
      {
        text: { tr: "Çamaşır Makinelerine Filtre Dağıt", en: "Hand Out Washing Machine Filters", de: "Filter für Waschmaschinen verteilen" },
        effects: { budget: -35, happiness: +5, cleanliness: +6 },
        outcome: {
          what: { tr: "Evlere makine filtresi dağıtıldı. Kimi düzenli temizliyor, kimi çoktan söküp attı.", en: "Households were given a filter for their machine. Some clean it regularly, others have already taken it out.", de: "Die Haushalte bekamen einen Filter für ihre Maschine. Manche reinigen ihn regelmäßig, andere haben ihn längst ausgebaut." },
          why: { tr: "Sentetik kumaşlar her yıkamada lif döker. Evde tutulan lif ne çamura ne tarlaya ulaşır, yeter ki filtre takılı kalsın.", en: "Synthetic fabrics shed fibres in every wash. Fibres caught at home reach neither the sludge nor the field, as long as the filter stays in.", de: "Synthetische Stoffe verlieren bei jeder Wäsche Fasern. Was zu Hause hängen bleibt, erreicht weder Schlamm noch Feld, solange der Filter drinbleibt." }
        }
      },
      {
        text: { tr: "Sermeye Devam Edilsin", en: "Let Them Keep Spreading It", de: "Weiter ausbringen lassen" },
        effects: { budget: +30, happiness: +4, cleanliness: -12 },
        outcome: {
          what: { tr: "Hasat iyiydi, kimse bir fark görmedi. Sağanaktan sonra parçacıklar yeniden derede bulundu.", en: "The harvest was good and nobody noticed a difference. After a downpour, the particles turned up in the stream again.", de: "Die Ernte war gut, niemand merkte einen Unterschied. Nach einem Wolkenbruch fanden sich die Teilchen wieder im Bach." },
          why: { tr: "Yağmur, tarladaki parçacıkları derelere ve yeraltı suyuna geri taşır. Böylece plastik süzüldüğü suya döner, yol boyunca toprağa da karışmış olur.", en: "Rain carries the particles from the fields back into streams and groundwater. The plastic returns to the water it was filtered from, and on the way it has got into the soil as well.", de: "Regen trägt die Teilchen von den Feldern zurück in Bäche und Grundwasser. Das Plastik kehrt in das Wasser zurück, aus dem es gefiltert wurde, und steckt nun auch im Boden." }
        }
      }
    ]
  },
  {
    id: 'microplastic-leaked-study',
    follows: { eventId: 'microplastic-water', choices: [1], afterDays: 5 },
    title: { tr: "Gizlediğiniz Rapor Gazetede", en: "The Study You Hid Is in the Paper", de: "Die verschwiegene Studie steht in der Zeitung" },
    description: { tr: "Mikroplastik araştırmasını halka açıklamamıştınız. Araştırma ekibinden biri raporu gazeteye verdi. Manşet soruyor: “Suyumuzda başka ne var?”", en: "You did not publish the microplastics study. Someone from the research team has given it to a newspaper. The headline asks: “What else is in our water?”", de: "Sie haben die Mikroplastik-Studie nicht veröffentlicht. Jemand aus dem Forschungsteam hat sie einer Zeitung gegeben. Die Schlagzeile fragt: „Was ist noch in unserem Wasser?“" },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['water'] },
    sources: [
      { label: "Michigan Public: Flint su krizi görev gücü raporu (2016)", url: 'https://www.michiganpublic.org/politics-government/2016-03-23/flint-task-force-report-says-gov-snyder-relied-on-bad-information-from-state-agencies', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Her Ölçümü Her Hafta Yayımla", en: "Publish Every Result Every Week", de: "Alle Messwerte wöchentlich veröffentlichen" },
        effects: { budget: -40, happiness: -3, cleanliness: +10 },
        outcome: {
          what: { tr: "İlk tablolar insanları korkuttu. Birkaç hafta sonra daha iyi sorular sormaya başladılar.", en: "The first tables frightened people. After a few weeks they began to ask better questions.", de: "Die ersten Tabellen machten den Leuten Angst. Nach ein paar Wochen stellten sie bessere Fragen." },
          why: { tr: "Güveni iyi sayılar değil, kontrol edilebilen sayılar kurar. Kaybetmesi bir gün, geri kazanması aylar sürer.", en: "Trust does not come from good numbers but from numbers that can be checked. It is lost in a day and takes far longer to win back.", de: "Vertrauen entsteht nicht durch gute Zahlen, sondern durch überprüfbare. Verloren ist es an einem Tag, zurückgewonnen erst viel später." }
        }
      },
      {
        text: { tr: "Özür Dile, Şişe Su Dağıt", en: "Apologise and Hand Out Bottled Water", de: "Sich entschuldigen und Flaschenwasser verteilen" },
        effects: { budget: -70, happiness: +8, cleanliness: -7 },
        outcome: {
          what: { tr: "Özür ve bedava su ortalığı yatıştırdı. Boş şişeler çöp kutularından taştı.", en: "The apology and the free water calmed things down. Empty bottles spilled out of the bins.", de: "Die Entschuldigung und das kostenlose Wasser beruhigten die Lage. Aus den Mülleimern quollen leere Flaschen." },
          why: { tr: "Sudaki plastiğe karşı plastik şişe dağıttınız. Musluktan akan su ise hiç değişmedi.", en: "You answered plastic in the water with plastic bottles. What comes out of the tap has not changed at all.", de: "Auf Plastik im Wasser haben Sie mit Plastikflaschen geantwortet. Am Leitungswasser hat sich nichts geändert." }
        }
      },
      {
        text: { tr: "Araştırmanın Güvenilmez Olduğunu Söyle", en: "Call the Study Unreliable", de: "Die Studie für unseriös erklären" },
        effects: { budget: 0, happiness: -16, cleanliness: -6 },
        outcome: {
          what: { tr: "İki gün boyunca konuşulan buydu. Sonra başka bir üniversite testi tekrarladı ve aynı sonucu buldu.", en: "For two days that was the story. Then another university repeated the test and found the same thing.", de: "Zwei Tage lang war das die Nachricht. Dann wiederholte eine andere Universität den Test und fand dasselbe." },
          why: { tr: "ABD’nin Flint kentinde valilik, halkın aylarca süren şikâyetlerine rağmen kendi kurumlarından gelen yanlış bilgiye dayandı. Ancak sudaki kurşun resmen kabul edilince yön değiştirdi.", en: "In Flint, in the US, the governor’s office went on relying on wrong information from its own agencies despite months of complaints from residents. It changed course only when the lead in the water was finally acknowledged.", de: "In Flint in den USA verließ sich das Büro des Gouverneurs trotz monatelanger Beschwerden auf falsche Angaben der eigenen Behörden. Den Kurs änderte es erst, als das Blei im Wasser endlich eingeräumt wurde." }
        }
      }
    ]
  },
  {
    id: 'green-jobs-poached',
    follows: { eventId: 'green-jobs-training', choices: [0], afterDays: 6 },
    title: { tr: "Mezunlara Başka Yerden Teklif Var", en: "The Graduates Have Other Offers", de: "Angebote von anderswo" },
    description: { tr: "Parasını verdiğiniz yeşil iş programı ilk mezunlarını verdi. Başka bölgelerden şirketler onları daha yüksek maaşla çağırıyor.", en: "The green jobs programme you funded has its first graduates. Companies in other regions are already calling them with better pay.", de: "Ihr Programm für grüne Berufe hat die ersten Absolventinnen und Absolventen. Firmen aus anderen Regionen rufen schon mit höheren Löhnen an." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['energy'] },
    sources: [
      { label: "Uluslararası Enerji Ajansı: Dünya Enerji İstihdamı 2025", url: 'https://www.iea.org/reports/world-energy-employment-2025/executive-summary', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Kamu Çatılarını Onlara Ver", en: "Give Them the Public Roofs", de: "Ihnen die öffentlichen Dächer geben" },
        effects: { budget: -40, happiness: +6, cleanliness: +7 },
        outcome: {
          what: { tr: "Okulların çatısına panelleri mahallenin gençleri taktı. En ucuz teklif bu değildi.", en: "Young people from the neighbourhood fitted the panels on the schools. It was not the cheapest bid.", de: "Junge Leute aus dem Viertel montierten die Module auf den Schulen. Das günstigste Angebot war es nicht." },
          why: { tr: "Uluslararası Enerji Ajansı’nın anketinde şirketlerin yaklaşık yüzde 60’ı işçi sıkıntısı bildirdi, yani eğitimli insan her yerde aranıyor. Eğitim beceri kazandırır, kalmak için ise iş gerekir.", en: "In a survey by the International Energy Agency, around 60 percent of companies reported labour shortages, so trained people are wanted everywhere. Training gives people skills. To stay, they need work.", de: "In einer Umfrage der Internationalen Energieagentur meldeten rund 60 Prozent der Firmen Arbeitskräftemangel, Fachleute sind also überall gefragt. Eine Ausbildung schafft Können. Zum Bleiben braucht es Arbeit." }
        }
      },
      {
        text: { tr: "İki Yıl Kalma Şartı Koy", en: "Make Them Stay for Two Years", de: "Zwei Jahre Bleibepflicht" },
        effects: { budget: +20, happiness: -11, cleanliness: +5 },
        outcome: {
          what: { tr: "Çoğu imzaladı ve kaldı, gönüllü olanı azdı. Bir sonraki kursa daha az kişi başvurdu.", en: "Most of them signed and stayed, few of them gladly. Fewer people applied for the next course.", de: "Die meisten unterschrieben und blieben, gern taten es wenige. Für den nächsten Kurs bewarben sich weniger." },
          why: { tr: "Sözleşme insanı tutar ama ikna etmez. Kursa gelmenin bedeli artınca gelen azalır.", en: "A contract holds people, it does not win them over. When joining costs more, fewer people join.", de: "Ein Vertrag hält Menschen fest, überzeugt sie aber nicht. Wenn die Teilnahme mehr kostet, nehmen weniger teil." }
        }
      },
      {
        text: { tr: "Gitsinler, Yeni Sınıf Aç", en: "Let Them Go and Train the Next Class", de: "Gehen lassen und neu ausbilden" },
        effects: { budget: -25, happiness: +9, cleanliness: -3 },
        outcome: {
          what: { tr: "Uğurlama güzel geçti, yeni sınıf da hemen doldu. Buradaki çatılar ise hâlâ bekliyor.", en: "The send-off was warm, and the next class filled up at once. The roofs here are still waiting.", de: "Der Abschied war herzlich, und der nächste Kurs war sofort voll. Die Dächer hier warten noch immer." },
          why: { tr: "Başka yere takılan panel de havayı temizler. Ama eğitimin parasını bu bölge verdi, ilk faydasını başkası gördü.", en: "A panel fitted somewhere else cleans the air too. But this region paid for the training, and another one got the first benefit.", de: "Auch ein Modul, das anderswo montiert wird, hilft der Luft. Bezahlt hat die Ausbildung aber diese Region, und den ersten Nutzen hat eine andere." }
        }
      }
    ]
  },
  {
    id: 'green-jobs-smoking-roof',
    follows: { eventId: 'green-jobs-training', choices: [1], afterDays: 5 },
    title: { tr: "Okulun Çatısından Duman", en: "Smoke from the School Roof", de: "Rauch vom Schuldach" },
    description: { tr: "Yeşil iş eğitimini şirketlere bıraktınız. Acele eden bir şirket çatıya eğitimsiz işçi çıkardı. Bugün okulun çatısındaki panellerden duman yükseldi.", en: "You left green jobs training to the companies. One of them was in a hurry and sent untrained workers up on the roof. Today, smoke rose from the panels on the school.", de: "Sie haben die Ausbildung für grüne Berufe den Firmen überlassen. Eine hatte es eilig und schickte ungelernte Kräfte aufs Dach. Heute stieg Rauch von den Modulen auf der Schule auf." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['energy', 'hazard'] },
    sources: [
      { label: "Solar Power Portal: güneş paneli yangınlarında montaj hatası (BRE raporu)", url: 'https://www.solarpowerportal.co.uk/solar-pv/solar-pv-fires-predominantly-caused-by-installer-error-government-report-concludes', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Bütün Çatıları Denetle", en: "Inspect Every Roof", de: "Alle Dächer prüfen" },
        effects: { budget: -70, happiness: -5, cleanliness: +9 },
        outcome: {
          what: { tr: "Denetçiler başka çatılarda da gevşek bağlantı buldu. Onarılana kadar paneller kapalı kaldı.", en: "The inspectors found loose connections on other roofs too. The panels stayed off until they were repaired.", de: "Die Prüfer fanden auch auf anderen Dächern lose Anschlüsse. Bis zur Reparatur blieben die Module abgeschaltet." },
          why: { tr: "Birleşik Krallık hükümeti için incelenen güneş paneli yangınlarının yüzde 36’sı montaj hatasına, yüzde 12’si ürün hatasına bağlandı. Yaklaşık yarısında ise tek bir neden bulunamadı.", en: "Of the solar fires examined for the UK government, 36 percent were put down to faulty installation and 12 percent to faulty products. For almost half, no single cause could be found.", de: "Von den Solarbränden, die für die britische Regierung untersucht wurden, gingen 36 Prozent auf Montagefehler und 12 Prozent auf fehlerhafte Produkte zurück. Bei fast der Hälfte fand sich keine eindeutige Ursache." }
        }
      },
      {
        text: { tr: "Eğitimi Şimdi Kamu Versin", en: "Fund the Training After All", de: "Die Ausbildung doch bezahlen" },
        effects: { budget: -95, happiness: +9, cleanliness: +5 },
        outcome: {
          what: { tr: "Kurs açıldı ve aynı gün doldu. Öğrencilerin ilk ödevi okulun çatısı oldu.", en: "The course opened and filled up the same day. The first assignment was the school roof.", de: "Der Kurs startete und war am selben Tag voll. Die erste Übungsaufgabe war das Schuldach." },
          why: { tr: "Eğitimin parasını bir şirket verir, faydasını hepsi görür. Bu yüzden her biri ötekini bekler ve iş kamuya kalır.", en: "One company pays for training and all of them benefit. So each waits for the others, and the task falls to the public.", de: "Eine Firma bezahlt die Ausbildung, alle profitieren davon. Deshalb wartet jede auf die andere, und die Aufgabe bleibt bei der öffentlichen Hand." }
        }
      },
      {
        text: { tr: "Çatı Panellerini Yasakla", en: "Ban Panels on Roofs", de: "Module auf Dächern verbieten" },
        effects: { budget: 0, happiness: -6, cleanliness: -11 },
        outcome: {
          what: { tr: "O günden sonra hiçbir çatıdan duman çıkmadı. Elektrik yeniden eski santralden gelmeye başladı.", en: "No roof has smoked since that day. The power came from the old plant again.", de: "Seitdem rauchte kein Dach mehr. Der Strom kam wieder aus dem alten Kraftwerk." },
          why: { tr: "Sorun panelde değil, nasıl takıldığındaydı. Yasak, dumanı çatıdan alıp santralin bacasına taşıdı.", en: "The problem was not the panel but the way it was fitted. The ban moved the smoke from the roof to the chimney of the power plant.", de: "Das Problem war nicht das Modul, sondern die Montage. Das Verbot hat den Rauch vom Dach in den Schornstein des Kraftwerks verlegt." }
        }
      }
    ]
  },

  // --- Sonuçlar: kooperatif büyüyünce, bir proje açılınca, Kara Holding büyüyünce ---
  {
    id: 'coop-compost-depot',
    requiresCoop: 2,
    title: { tr: "Kooperatif Eski Depoyu İstiyor", en: "The Co-op Wants the Old Depot", de: "Die Genossenschaft will das alte Depot" },
    description: { tr: "Temiz seçimlerinizle büyüyen Yeşil Kooperatif, kasabanın yemek atığını komposta çevirmek için boş depoyu istiyor. Aynı arsaya bir market zinciri de para öneriyor.", en: "The Green Co-op has grown with your clean choices. It wants the empty depot to turn the town’s food waste into compost. A supermarket chain is offering money for the same plot.", de: "Die Grüne Genossenschaft ist mit Ihren sauberen Entscheidungen gewachsen. Sie will im leeren Depot aus Essensresten Kompost machen. Für dasselbe Grundstück bietet eine Supermarktkette Geld." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste', 'soil'] },
    sources: [
      { label: "UNEP: dünya günde 1 milyardan fazla öğünü çöpe atıyor (2024)", url: 'https://www.unep.org/en/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Depoyu Kooperatife Ver", en: "Give It to the Co-op", de: "Das Depot der Genossenschaft geben" },
        effects: { budget: -30, happiness: -4, cleanliness: +11 },
        outcome: {
          what: { tr: "İlk haftalarda koku yüzünden şikâyet geldi, sonra düzen oturdu. Mahalle bahçeleri artık kendi toprağını alıyor.", en: "There were complaints about the smell in the first weeks, then things settled down. The allotments now get their own soil.", de: "In den ersten Wochen gab es Beschwerden über den Geruch, dann lief es. Die Kleingärten bekommen jetzt eigene Erde." },
          why: { tr: "BM Çevre Programı’na göre gıda kaybı ve israfı, küresel sera gazı salımının yüzde 8 ile 10’unu oluşturuyor. Kompost israfı geri almaz ama yemek artığındaki besini toprağa döndürür.", en: "According to the UN Environment Programme, food loss and waste cause 8 to 10 percent of global greenhouse gas emissions. Compost does not undo the waste, but it returns the nutrients in the scraps to the soil.", de: "Laut UN-Umweltprogramm verursachen Lebensmittelverluste und -abfälle 8 bis 10 Prozent der weltweiten Treibhausgase. Kompost macht die Verschwendung nicht rückgängig, bringt aber die Nährstoffe in den Boden zurück." }
        }
      },
      {
        text: { tr: "Arsayı İkiye Böl", en: "Split the Plot", de: "Das Grundstück teilen" },
        effects: { budget: +20, happiness: +6, cleanliness: +3 },
        outcome: {
          what: { tr: "Market de kompost alanı da açıldı, ikisi de dar geldi. Kooperatif artıkların yarısını alabiliyor.", en: "Both the shop and the compost yard opened, and both are short of space. The co-op can take half of the scraps.", de: "Supermarkt und Kompostplatz eröffneten, und beiden fehlt Platz. Die Genossenschaft kann die Hälfte der Reste annehmen." },
          why: { tr: "Uzlaşma iki tarafı da biraz memnun eder. Ama yemek artığının miktarı arsanın boyuna göre azalmaz.", en: "A compromise makes both sides a little happy. But the amount of food scraps does not shrink to fit the plot.", de: "Ein Kompromiss macht beide Seiten ein wenig zufrieden. Die Menge der Essensreste richtet sich aber nicht nach der Größe des Grundstücks." }
        }
      },
      {
        text: { tr: "Zincire Sat", en: "Sell It to the Chain", de: "An die Kette verkaufen" },
        effects: { budget: +35, happiness: -7, cleanliness: -6 },
        outcome: {
          what: { tr: "Para kasaya girdi, market açıldı. Kooperatif kompostu bahçelerde sürdürmeye çalıştı ve yarıda bıraktı.", en: "The money came in and the shop opened. The co-op tried to go on composting in back gardens and gave up halfway.", de: "Das Geld kam, der Supermarkt öffnete. Die Genossenschaft versuchte es in Hinterhöfen weiter und gab auf halbem Weg auf." },
          why: { tr: "Gönüllü emek bedavadır ama yere ihtiyacı vardır. Yeri satınca o emeği de kaybedersiniz.", en: "Volunteer work is free, but it needs a place. Sell the place and you lose the work as well.", de: "Ehrenamtliche Arbeit kostet nichts, braucht aber einen Ort. Wer den Ort verkauft, verliert auch die Arbeit." }
        }
      }
    ]
  },
  {
    id: 'coop-shared-sun',
    requiresCoop: 3,
    title: { tr: "Komşular da Ortak Olmak İstiyor", en: "The Neighbours Want a Share", de: "Die Nachbarn wollen mitmachen" },
    description: { tr: "Temiz seçimlerinizle büyüyen Yeşil Kooperatif’in okul çatısındaki panelleri, okulun ihtiyacından fazlasını üretiyor. Komşular ortak olup bu elektriği kullanmak istiyor. Dağıtım şirketi karşı çıkıyor.", en: "The Green Co-op has grown with your clean choices, and its panels on the school roof make more power than the school needs. The neighbours want to buy in and use it. The grid company objects.", de: "Die Grüne Genossenschaft ist mit Ihren sauberen Entscheidungen gewachsen. Ihre Module auf dem Schuldach liefern mehr Strom, als die Schule braucht. Die Nachbarn wollen einsteigen und ihn nutzen. Der Netzbetreiber ist dagegen." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['energy'] },
    sources: [
      { label: "Avrupa Komisyonu: enerji toplulukları", url: 'https://energy.ec.europa.eu/topics/markets-and-consumers/energy-consumers-and-prosumers/energy-communities_en', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Komşular Ortak Olsun", en: "Let the Neighbours Buy In", de: "Die Nachbarn beteiligen" },
        effects: { budget: -35, happiness: +8, cleanliness: +6 },
        outcome: {
          what: { tr: "İmzalar spor salonunda atıldı. İlk fatura kısaldı, ilk toplantı uzadı.", en: "They signed up in the school gym. The first bill was smaller, and the first meeting was longer.", de: "Unterschrieben wurde in der Turnhalle. Die erste Rechnung fiel kleiner aus, die erste Versammlung länger." },
          why: { tr: "Avrupa Birliği buna enerji topluluğu diyor: insanlar enerjiyi birlikte üretip paylaşıyor. Avrupa Komisyonu’na göre bu, faturaları düşürebilir, yerel iş yaratabilir ve yenilenebilir enerjiye desteği artırabilir.", en: "The European Union calls this an energy community: people produce and share energy together. According to the European Commission it can lower bills, create local jobs and increase support for renewable energy.", de: "Die Europäische Union nennt das eine Energiegemeinschaft: Menschen erzeugen und teilen Energie gemeinsam. Laut EU-Kommission kann das Rechnungen senken, Arbeitsplätze vor Ort schaffen und die Zustimmung zu Ökostrom erhöhen." }
        }
      },
      {
        text: { tr: "Dağıtım Şirketi İşletsin", en: "Let the Grid Company Run It", de: "Den Netzbetreiber machen lassen" },
        effects: { budget: +25, happiness: -5, cleanliness: +7 },
        outcome: {
          what: { tr: "Sistem sessizce ve düzenli çalışıyor. Kazanç artık başka bir defterde yazıyor.", en: "The system runs quietly and reliably. The income now stands in somebody else’s books.", de: "Die Anlage läuft leise und zuverlässig. Die Einnahmen stehen jetzt in fremden Büchern." },
          why: { tr: "Aynı panel aynı elektriği üretir, hava için fark etmez. Fark, gelirin kime kaldığında ve kimin karar verdiğindedir.", en: "The same panel makes the same power, so the air does not care. What differs is who keeps the income and who decides.", de: "Dasselbe Modul liefert denselben Strom, für die Luft ist das gleich. Der Unterschied liegt darin, wer verdient und wer entscheidet." }
        }
      },
      {
        text: { tr: "Yalnız Okul Kullansın", en: "Keep It for the School", de: "Nur für die Schule" },
        effects: { budget: 0, happiness: +1, cleanliness: -4 },
        outcome: {
          what: { tr: "Okulun ışıkları bedava yanıyor. Tatilde ve öğlen üretilen fazlası kullanılmadan kalıyor.", en: "The school’s lights burn for free. The surplus at noon and in the holidays goes unused.", de: "In der Schule brennt das Licht umsonst. Der Überschuss am Mittag und in den Ferien bleibt ungenutzt." },
          why: { tr: "Paylaşılmayan güneş elektriği birikmez, o an kullanılmazsa kaybolur. Mahalle de o saatte eski santralin elektriğini kullanır.", en: "Solar power that is not shared does not pile up. If nobody uses it at that moment, it is lost, and the neighbourhood runs on the old power plant instead.", de: "Solarstrom, der nicht geteilt wird, sammelt sich nicht an. Nutzt ihn in dem Moment niemand, ist er verloren, und das Viertel läuft mit dem alten Kraftwerk." }
        }
      }
    ]
  },
  {
    id: 'coop-repair-evenings',
    requiresCoop: 4,
    title: { tr: "Tamir Akşamlarına Yetişilemiyor", en: "The Repair Evenings Are Overrun", de: "Der Reparaturabend platzt aus allen Nähten" },
    description: { tr: "Yeşil Kooperatif’i temiz seçimleriniz büyüttü, şimdi tamir akşamlarında kuyruk kapıya taşıyor. Birkaç gönüllü herkese yetişmeye çalışıyor, yedek parça da zor bulunuyor.", en: "Your clean choices made the Green Co-op grow, and now the queue at its repair evenings reaches out of the door. A handful of volunteers are trying to serve everyone, and spare parts are hard to find.", de: "Ihre sauberen Entscheidungen haben die Grüne Genossenschaft wachsen lassen, und jetzt reicht die Schlange beim Reparaturabend bis vor die Tür. Eine Handvoll Freiwilliger kommt kaum hinterher, und Ersatzteile sind schwer zu finden." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste'] },
    sources: [
      { label: "Avrupa Komisyonu: tamir hakkı önerisi (2023)", url: 'https://malta.representation.ec.europa.eu/news/right-repair-commission-introduces-new-consumer-rights-easy-and-attractive-repairs-2023-03-22_sk', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Gönüllülere Maaş Bağla", en: "Pay the Volunteers", de: "Die Freiwilligen bezahlen" },
        effects: { budget: -40, happiness: +8, cleanliness: +7 },
        outcome: {
          what: { tr: "Atölye artık her gün açık ve kuyruk eridi. Maaşlar her ay bütçeden çıkıyor.", en: "The workshop is now open every day, and the queue has gone. The wages come out of the budget every month.", de: "Die Werkstatt ist jetzt täglich offen, die Schlange ist weg. Die Löhne kommen jeden Monat aus der Kasse." },
          why: { tr: "Avrupa Komisyonu, tamir edilebilecek ürünlerin erkenden atılmasının AB’de yılda 35 milyon ton atık çıkardığını ve tüketiciye yaklaşık 12 milyar avroya mal olduğunu hesaplıyor. Tamir edilen her tost makinesi, üretilmesi gerekmeyen bir tane demektir.", en: "The European Commission estimates that throwing away repairable products too early creates 35 million tonnes of waste a year in the EU and costs consumers almost 12 billion euros. Every toaster that is repaired is one that does not have to be built.", de: "Die EU-Kommission schätzt, dass zu früh weggeworfene, reparierbare Produkte in der EU jährlich 35 Millionen Tonnen Abfall verursachen und Verbraucher fast 12 Milliarden Euro kosten. Jeder reparierte Toaster ist einer, der nicht gebaut werden muss." }
        }
      },
      {
        text: { tr: "Satıcılara Yedek Parça Zorunluluğu Getir", en: "Make Sellers Supply Spare Parts", de: "Händler zu Ersatzteilen verpflichten" },
        effects: { budget: -10, happiness: -7, cleanliness: +10 },
        outcome: {
          what: { tr: "Dükkânlar yaygın modellerin parçasını bulundurmaya başladı. Fiyatlar biraz arttı, tamirler kısaldı.", en: "Shops began to stock parts for the common models. Prices went up a little, and repairs got quicker.", de: "Die Läden führten nun Teile für gängige Modelle. Die Preise stiegen etwas, die Reparaturen gingen schneller." },
          why: { tr: "Tamir çoğu kez bulunamayan küçük bir parça yüzünden yarım kalır. Parçayı en kolay, cihazı satan sağlar.", en: "Many repairs fail because of one small part that cannot be found. The one who sells the device can supply it most easily.", de: "Viele Reparaturen scheitern an einem kleinen Teil, das nicht zu finden ist. Am leichtesten kann es der liefern, der das Gerät verkauft." }
        }
      },
      {
        text: { tr: "Atölyeyi Kapat, Dinlensinler", en: "Close It and Let Them Rest", de: "Schließen und sie ausruhen lassen" },
        effects: { budget: +20, happiness: -8, cleanliness: -7 },
        outcome: {
          what: { tr: "Gönüllüler akşamlarına kavuştu. Kuyruktaki tost makineleri çöpe gitti.", en: "The volunteers got their evenings back. The toasters in the queue went into the rubbish.", de: "Die Freiwilligen hatten ihre Abende zurück. Die Toaster aus der Schlange landeten im Müll." },
          why: { tr: "Gönüllü iş çok şey taşır ama bir yere kadar. Desteklenmeyince biter, atık da eski yerine döner.", en: "Volunteer work carries a great deal, but only up to a point. Without support it ends, and the waste goes back to where it was.", de: "Ehrenamt trägt viel, aber nur bis zu einem gewissen Punkt. Ohne Unterstützung endet es, und der Abfall ist wieder da." }
        }
      }
    ]
  },
  {
    id: 'recycling-battery-fire',
    followsProject: { projectId: 'recycle-plant', afterDays: 4 },
    title: { tr: "Ayrıştırma Hattında Yangın", en: "Fire on the Sorting Line", de: "Feuer in der Sortieranlage" },
    description: { tr: "Açtığınız geri dönüşüm tesisinde gece yangın çıktı. İtfaiye nedenini buldu: geri dönüşüm kutusuna atılmış bir telefon bataryası.", en: "There was a fire in the night at the recycling plant you opened. The fire brigade found the cause: a phone battery that someone had thrown into the recycling bin.", de: "In der Recyclinganlage, die Sie eröffnet haben, brannte es in der Nacht. Die Feuerwehr fand die Ursache: einen Handyakku, den jemand in die Wertstofftonne geworfen hatte." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['waste', 'hazard'] },
    sources: [
      { label: "Material Focus: atık sisteminde yılda 1.200 batarya yangını (2024)", url: 'https://materialfocus.org.uk/?p=23757', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Her Dükkâna Batarya Kutusu Koy", en: "Put Battery Boxes in Every Shop", de: "Akkuboxen in jedem Laden aufstellen" },
        effects: { budget: -30, happiness: +2, cleanliness: +9 },
        outcome: {
          what: { tr: "Kutular birkaç günde doldu. Banda yine de ara sıra batarya düşüyor.", en: "The boxes filled up within days. A battery still ends up on the belt now and then.", de: "Die Boxen waren nach wenigen Tagen voll. Ab und zu landet trotzdem noch ein Akku auf dem Band." },
          why: { tr: "Lityum bataryalar çöp kamyonunda ya da bantta ezilince alev alabilir. Birleşik Krallık’ta bir yılda çöp kamyonlarında ve atık sahalarında 1.200’den fazla batarya yangını sayıldı, 2022’ye göre yüzde 71 artış.", en: "Lithium batteries can catch fire when they are crushed in a bin lorry or on a sorting line. In the UK, more than 1,200 battery fires were counted in bin lorries and waste sites in one year, 71 percent more than in 2022.", de: "Lithium-Akkus können Feuer fangen, wenn sie im Müllwagen oder auf dem Band zerquetscht werden. In Großbritannien zählte man in einem Jahr mehr als 1.200 Akkubrände in Müllwagen und Abfallanlagen, 71 Prozent mehr als 2022." }
        }
      },
      {
        text: { tr: "Hatta Isı Kamerası Tak", en: "Fit Heat Cameras on the Line", de: "Wärmekameras am Band einbauen" },
        effects: { budget: -50, happiness: +7, cleanliness: +5 },
        outcome: {
          what: { tr: "Kızışan bataryalar artık alev almadan ayıklanıyor. Bant daha sık duruyor, işçiler ise daha rahat.", en: "Batteries that heat up are now picked out before they burn. The belt stops more often, but the workers feel safer.", de: "Heiß werdende Akkus werden jetzt vor dem Brand aussortiert. Das Band steht öfter still, dafür fühlen sich die Beschäftigten sicherer." },
          why: { tr: "Kamera tehlikeyi erken görür ama bataryayı kutudan uzak tutmaz. En ucuz yangın, hiç başlamayandır ve o evde, ayırırken önlenir.", en: "A camera sees the danger early, but it does not keep batteries out of the bin. The cheapest fire is the one that never starts, and that is prevented at home, when people sort their waste.", de: "Eine Kamera erkennt die Gefahr früh, hält Akkus aber nicht aus der Tonne fern. Am billigsten ist das Feuer, das nie entsteht, und das verhindert man zu Hause beim Trennen." }
        }
      },
      {
        text: { tr: "Küçük Parçaları Artık Alma", en: "Stop Accepting Small Items", de: "Kleinteile nicht mehr annehmen" },
        effects: { budget: +20, happiness: -5, cleanliness: -10 },
        outcome: {
          what: { tr: "Hat bir daha yanmadı. Kabul edilmeyen her şey, bataryalarla birlikte çöplüğe gidiyor.", en: "The line has not burned again. Everything it turns away goes to landfill, batteries included.", de: "Die Anlage brannte nicht wieder. Alles, was sie ablehnt, geht samt Akkus auf die Deponie." },
          why: { tr: "Tehlikeli parçayı geri çevirmek onu yok etmez. Yalnızca kameranın ve itfaiyenin olmadığı bir yere gönderir.", en: "Turning a dangerous item away does not make it disappear. It only sends it to a place with no cameras and no fire crew.", de: "Ein gefährliches Teil abzulehnen lässt es nicht verschwinden. Es landet nur dort, wo keine Kamera und keine Feuerwehr ist." }
        }
      }
    ]
  },
  {
    id: 'park-rising-rents',
    followsProject: { projectId: 'public-park', afterDays: 5 },
    title: { tr: "Parkın Çevresinde Kiralar Artıyor", en: "Rents Are Rising Around the Park", de: "Rund um den Park steigen die Mieten" },
    description: { tr: "Yaptığınız şehir parkı her akşam dolu. Ev sahipleri de bunu fark etti: çevredeki kiralar artıyor, eski kiracılar taşınmaya başladı.", en: "The city park you built is full every evening. The landlords have noticed too: rents around it are going up, and long-time tenants have begun to move out.", de: "Der Stadtpark, den Sie gebaut haben, ist jeden Abend voll. Das haben auch die Vermieter bemerkt: Ringsum steigen die Mieten, und langjährige Mieter ziehen weg." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['landuse'] },
    sources: [
      { label: "Nature Communications: Avrupa ve Kuzey Amerika’da yeşil soylulaştırma (2022)", url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9250502', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Kiralara Sınır Koy", en: "Cap the Rents", de: "Die Mieten deckeln" },
        effects: { budget: -30, happiness: +9, cleanliness: 0 },
        outcome: {
          what: { tr: "Kiracılar yerinde kaldı ve parkta bir şenlik yaptı. Ev sahipleri tadilatları erteledi.", en: "The tenants stayed and held a party in the park. The landlords put off their renovations.", de: "Die Mieter blieben und feierten ein Fest im Park. Die Vermieter verschoben ihre Renovierungen." },
          why: { tr: "28 şehri inceleyen bir araştırma, 17’sinde 1990’lar ve 2000’lerdeki yeşillendirme ile soylulaştırma arasında en az on yıl süren bir bağ buldu. Araştırmacılar parkın yanına kiracıyı koruyan politikalar da öneriyor.", en: "A study of 28 cities found that in 17 of them, greening in the 1990s and 2000s was linked to gentrification for at least a decade. The researchers call for policies that protect residents to go with the parks.", de: "Eine Studie zu 28 Städten fand in 17 davon für mindestens ein Jahrzehnt einen Zusammenhang zwischen Begrünung in den 1990ern und 2000ern und Verdrängung. Die Forschenden fordern, neben den Parks auch die Bewohner zu schützen." }
        }
      },
      {
        text: { tr: "Her Mahalleye Küçük Park Yap", en: "Build Small Parks Everywhere", de: "Kleine Parks in allen Vierteln" },
        effects: { budget: -60, happiness: +3, cleanliness: +11 },
        outcome: {
          what: { tr: "Boş arsalar birer birer yeşillendi. Parkın çevresindeki kiralar hemen düşmedi ama artış yavaşladı.", en: "Empty plots turned green one by one. Rents around the big park did not fall at once, but they rose more slowly.", de: "Eine Brache nach der anderen wurde grün. Die Mieten am großen Park sanken nicht sofort, stiegen aber langsamer." },
          why: { tr: "Yeşil az bulunduğunda, yanında oturmak ayrıcalık olur ve fiyatı artar. Her sokakta varsa hiçbir sokak özel değildir.", en: "When green space is rare, living next to it is a privilege, and the price goes up. When every street has some, no street is special.", de: "Ist Grün selten, wird das Wohnen daneben zum Vorrecht, und der Preis steigt. Gibt es überall welches, ist keine Straße mehr besonders." }
        }
      },
      {
        text: { tr: "Piyasaya Bırak", en: "Leave It to the Market", de: "Dem Markt überlassen" },
        effects: { budget: +40, happiness: -13, cleanliness: 0 },
        outcome: {
          what: { tr: "Yeni gelenler daha çok vergi ödedi. Parkı isteyen ailelerin çoğu artık ona otobüsle geliyor.", en: "The newcomers paid more tax. Many of the families who had asked for the park now come to it by bus.", de: "Die Neuen zahlten mehr Steuern. Viele der Familien, die sich den Park gewünscht hatten, kommen jetzt mit dem Bus." },
          why: { tr: "Park herkes için yapıldı ama yanında kimin yaşayabileceğine fiyat karar verdi. Çevreyi iyileştirmek, kimin yararlanacağını kendiliğinden çözmez.", en: "The park was built for everyone, but the price decided who can live next to it. Improving the environment does not by itself settle who gets to enjoy it.", de: "Der Park war für alle gedacht, doch der Preis entschied, wer daneben wohnen kann. Eine bessere Umwelt klärt nicht von selbst, wer etwas davon hat." }
        }
      }
    ]
  },
  {
    id: 'solar-farm-weeds',
    followsProject: { projectId: 'solar-farm', afterDays: 4 },
    title: { tr: "Panellerin Arasında Ot Bitti", en: "Weeds Between the Panels", de: "Wildwuchs zwischen den Modulen" },
    description: { tr: "Kurduğunuz güneş santralinde sıraların arasını ot bürüdü, alt paneller gölgede kalıyor. İşletmeci ilaçlamak istiyor, bir arıcının ise başka bir fikri var.", en: "Weeds have grown between the rows of the solar plant you built, and the lower panels are in shade. The operator wants to spray them. A beekeeper has another idea.", de: "Zwischen den Reihen Ihres Solarkraftwerks wuchert es, und die unteren Module liegen im Schatten. Der Betreiber will spritzen. Eine Imkerei hat eine andere Idee." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['biodiversity', 'energy'] },
    sources: [
      { label: "Argonne Ulusal Laboratuvarı: güneş santrallerinde yerli bitkiler ve böcekler", url: 'https://www.anl.gov/node/423596/', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Yerli Çiçek ve Ot Ek", en: "Sow Native Flowers and Grasses", de: "Heimische Blumen und Gräser säen" },
        effects: { budget: -35, happiness: +2, cleanliness: +11 },
        outcome: {
          what: { tr: "İlk yıl çıplak görünen sıralar sonra çiçek açtı. Arıcı kovanlarını çitin yanına taşıdı.", en: "The rows looked bare at first, then they came into flower. The beekeeper moved the hives up to the fence.", de: "Erst sahen die Reihen kahl aus, dann blühten sie. Die Bienenstöcke stehen jetzt direkt am Zaun." },
          why: { tr: "ABD’de 2018’de yerli ot ve çiçek ekilen iki güneş santralinde araştırmacılar sonraki yıllarda böcek sayısının üçe, yerli arıların yirmiye katlandığını gördü. Aynı arazi hem elektrik hem yaşam alanı oldu.", en: "At two solar sites in the US sown with native grasses and flowers in 2018, researchers saw insect numbers triple over the following years and native bees increase twentyfold. The same land gave both power and habitat.", de: "An zwei Solaranlagen in den USA, wo 2018 heimische Gräser und Blumen gesät wurden, verdreifachte sich in den Folgejahren die Zahl der Insekten, die der Wildbienen stieg auf das Zwanzigfache. Dasselbe Land lieferte Strom und Lebensraum." }
        }
      },
      {
        text: { tr: "Koyun Otlat", en: "Let Sheep Graze", de: "Schafe weiden lassen" },
        effects: { budget: -20, happiness: +7, cleanliness: +4 },
        outcome: {
          what: { tr: "Koyunlar otu kısa tuttu, çoban da gölgeyi sevdi. Bir kabloyu kemirdikleri gün üretim durdu.", en: "The sheep kept the grass short, and the shepherd liked the shade. On the day they chewed through a cable, production stopped.", de: "Die Schafe hielten das Gras kurz, und im Schatten ließ es sich gut hüten. An dem Tag, als sie ein Kabel durchbissen, stand die Anlage still." },
          why: { tr: "Otu makine ya da ilaç yerine hayvan biçer, arazi hem elektrik hem hayvancılık için kullanılır. Ama sürekli otlanan yerde çiçek açmaya fırsat bulamaz.", en: "Animals do the work of a mower or a chemical, and the land serves both power and farming. But where sheep graze all the time, flowers rarely get a chance to bloom.", de: "Tiere ersetzen Mäher und Chemie, und die Fläche dient Strom und Landwirtschaft. Wo aber ständig geweidet wird, kommen Blumen kaum zum Blühen." }
        }
      },
      {
        text: { tr: "İlaçla", en: "Spray Weedkiller", de: "Unkrautvernichter spritzen" },
        effects: { budget: 0, happiness: -4, cleanliness: -12 },
        outcome: {
          what: { tr: "Sıraların arası birkaç günde bomboş kaldı. Arıcı kovanlarını toplayıp gitti.", en: "Within days the ground between the rows was bare. The beekeeper packed up the hives and left.", de: "Nach wenigen Tagen war der Boden zwischen den Reihen kahl. Die Bienenstöcke wurden abgeholt." },
          why: { tr: "İlaç otla birlikte böceğin yiyeceğini de yok eder. Temiz enerji üreten arazi, kirli bir bakımla boş bir alana dönebilir.", en: "Weedkiller removes the insects’ food together with the weeds. Land that makes clean power can end up empty of life if it is looked after the wrong way.", de: "Das Mittel vernichtet mit dem Unkraut auch die Nahrung der Insekten. Land, das sauberen Strom liefert, kann durch falsche Pflege leer werden." }
        }
      }
    ]
  },
  {
    id: 'eco-park-night-lights',
    followsProject: { projectId: 'eco-park', afterDays: 4 },
    title: { tr: "Ekolojik Park Aydınlatılsın mı?", en: "Lights for the Eco Park?", de: "Licht für den Ökopark?" },
    description: { tr: "İnsanlar yaptığınız ekolojik parka akşam da gelmek istiyor ve lamba talep ediyor. Parkın biyologları ise itiraz ediyor: gece böcekleri için karanlık da bir yaşam alanı.", en: "People want to use the eco park you built in the evening too, and they are asking for lamps. The park’s biologists object: for night insects, darkness is a habitat as well.", de: "Die Leute wollen den Ökopark, den Sie gebaut haben, auch abends nutzen und verlangen Lampen. Die Biologen des Parks sind dagegen: Für Nachtinsekten ist auch die Dunkelheit ein Lebensraum." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['light', 'biodiversity'] },
    sources: [
      { label: "Newcastle Üniversitesi: LED sokak lambaları ve tırtıllar (2021)", url: 'https://www.ncl.ac.uk/press/articles/archive/2021/08/ledstreetlights/', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Kısık, Sıcak Renkli ve Gece Yarısı Sönen Lamba", en: "Dim, Warm Lamps, Off at Midnight", de: "Gedimmte, warme Lampen bis Mitternacht" },
        effects: { budget: -40, happiness: +4, cleanliness: +7 },
        outcome: {
          what: { tr: "Ana yol loş bir ışıkla aydınlandı, gece yarısı park karardı. Bazı ziyaretçiler ışığı yetersiz buldu.", en: "The main path was lit softly, and at midnight the park went dark. Some visitors found the light too weak.", de: "Der Hauptweg war sanft beleuchtet, um Mitternacht wurde der Park dunkel. Manchen Gästen war das Licht zu schwach." },
          why: { tr: "Böceklere en çok ışığın mavi kısmı zarar verir. Kısmak, maviyi süzmek ve lambayı sınırlı saatlerde yakmak zararı azaltır, sıfırlamaz.", en: "The blue part of the light harms insects most. Dimming it, filtering out the blue and limiting the hours reduce the damage without removing it.", de: "Am schädlichsten für Insekten ist der blaue Anteil. Dimmen, Blaufilter und begrenzte Zeiten verringern den Schaden, beseitigen ihn aber nicht." }
        }
      },
      {
        text: { tr: "Bütün Parkı Aydınlat", en: "Light the Whole Park", de: "Den ganzen Park beleuchten" },
        effects: { budget: -30, happiness: +11, cleanliness: -11 },
        outcome: {
          what: { tr: "Park gece yarısına kadar koşanlarla doldu. Işıklı yolun yanındaki çalılarda daha az tırtıl sayıldı.", en: "The park was full of joggers until midnight. Fewer caterpillars were counted in the bushes beside the lit path.", de: "Bis Mitternacht war der Park voller Jogger. In den Büschen am beleuchteten Weg zählte man weniger Raupen." },
          why: { tr: "İngiltere’deki bir araştırmada LED sokak lambası altındaki çitlerde, karanlıktakilere göre yüzde 52 daha az tırtıl bulundu. Tırtıl azalınca onunla beslenen kuş da azalır.", en: "In a study in England, hedgerows under LED street lamps had 52 percent fewer caterpillars than unlit ones. Fewer caterpillars mean less food for birds.", de: "In einer Studie in England gab es in Hecken unter LED-Straßenlampen 52 Prozent weniger Raupen als in unbeleuchteten. Weniger Raupen bedeuten weniger Futter für Vögel." }
        }
      },
      {
        text: { tr: "Park Karanlık Kalsın", en: "Keep the Park Dark", de: "Den Park dunkel lassen" },
        effects: { budget: 0, happiness: -9, cleanliness: +6 },
        outcome: {
          what: { tr: "Gece kelebekleri ve yarasalar parkta kaldı. Akşam yürüyenler caddeye döndü.", en: "The moths and bats kept their park. The evening walkers went back to the road.", de: "Nachtfalter und Fledermäuse behielten ihren Park. Die Abendspaziergänger gingen zurück auf die Straße." },
          why: { tr: "Karanlık da korunması gereken bir şeydir, yalnızca görünmez. Ama doğayı koruyan karar, parkı kullanan insanın akşamını alır.", en: "Darkness is worth protecting too, it is just harder to see. But the decision that protects nature takes the evening away from the people who use the park.", de: "Auch Dunkelheit ist schützenswert, man sieht es nur nicht. Die Entscheidung für die Natur nimmt den Menschen aber den Abend im Park." }
        }
      }
    ]
  },
  {
    id: 'kara-holding-green-ad',
    requiresHolding: 1,
    title: { tr: "Kara Holding’in Yeşil Yaprağı", en: "Kara Holding’s Green Leaf", de: "Das grüne Blatt von Kara Holding" },
    description: { tr: "Siz paranın tarafını tuttukça Kara Holding büyüdü. Şimdi şehrin otobüslerine yeşil yapraklı bir reklam vermek istiyor: “Kara Holding, %100 doğa dostu.” İyi de ödüyor.", en: "Kara Holding has grown each time you sided with the money. Now it wants an advert with a green leaf on the town’s buses: “Kara Holding, 100% nature friendly.” It pays well.", de: "Immer wenn Sie sich für das Geld entschieden, wuchs Kara Holding. Jetzt will die Firma auf den Stadtbussen mit einem grünen Blatt werben: „Kara Holding, 100 % naturfreundlich.“ Sie zahlt gut." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['air'] },
    sources: [
      { label: "Avrupa Komisyonu: çevreci iddiaların %53’ü belirsiz ya da yanıltıcı", url: 'https://environment.ec.europa.eu/topics/circular-economy/green-claims_en', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Önce Kanıt İste", en: "Ask for Proof First", de: "Erst Belege verlangen" },
        effects: { budget: -10, happiness: +1, cleanliness: +8 },
        outcome: {
          what: { tr: "Ağaç resimli bir broşür geldi, içinde tek bir ölçüm yoktu. Reklam hiç yayımlanmadı.", en: "A brochure with pictures of trees arrived, without a single measurement in it. The advert never ran.", de: "Es kam eine Broschüre mit Baumbildern, aber ohne einen einzigen Messwert. Die Werbung erschien nie." },
          why: { tr: "Avrupa Komisyonu’na göre çevreci iddiaların yüzde 53’ü belirsiz, yanıltıcı ya da dayanaksız, yüzde 40’ının ise hiç kanıtı yok. “Doğa dostu” sözü ancak ardında ölçüm varsa bir şey söyler.", en: "According to the European Commission, 53 percent of green claims are vague, misleading or unfounded, and 40 percent have no supporting evidence. “Nature friendly” only means something if there is a measurement behind it.", de: "Laut EU-Kommission sind 53 Prozent der Umweltaussagen vage, irreführend oder unbegründet, und für 40 Prozent gibt es keinerlei Belege. „Naturfreundlich“ sagt nur etwas aus, wenn eine Messung dahintersteht." }
        }
      },
      {
        text: { tr: "Reklamın Yanına Gerçek Salımı Yaz", en: "Print the Real Emissions Beside It", de: "Die echten Emissionen danebenschreiben" },
        effects: { budget: -40, happiness: +9, cleanliness: +4 },
        outcome: {
          what: { tr: "Otobüslerde yaprağın yanında bacanın ölçümü de göründü. İnsanlar durakta rakamı konuşmaya başladı.", en: "On the buses, the chimney’s readings appeared next to the leaf. People at the stops began to talk about the figure.", de: "Auf den Bussen standen neben dem Blatt die Messwerte des Schornsteins. An den Haltestellen sprach man über die Zahl." },
          why: { tr: "Bir iddia ile ölçüm yan yana durunca karşılaştırma okura kalır. Şirketin reklamını yasaklamadan da gerçeği görünür kılabilirsiniz.", en: "When a claim and a measurement stand side by side, readers can compare for themselves. You can make the truth visible without banning the advert.", de: "Stehen Behauptung und Messwert nebeneinander, können alle selbst vergleichen. Man kann die Wahrheit sichtbar machen, ohne die Werbung zu verbieten." }
        }
      },
      {
        text: { tr: "Parayı Al, Yayımla", en: "Take the Money and Run It", de: "Geld nehmen und werben lassen" },
        effects: { budget: +80, happiness: -4, cleanliness: -9 },
        outcome: {
          what: { tr: "Otobüsler yeşile döndü, baca dönmedi. Dumanı soranların sayısı azaldı.", en: "The buses turned green, the chimney did not. Fewer people asked about the smoke.", de: "Die Busse wurden grün, der Schornstein nicht. Nach dem Rauch fragten weniger Leute." },
          why: { tr: "Yeşil görünmek çoğu zaman yeşil olmaktan ucuzdur. Görüntü işe yarayınca, filtreye para harcamak için sebep kalmaz.", en: "Looking green is often cheaper than being green. Once the image works, there is no reason left to spend money on a filter.", de: "Grün auszusehen ist oft billiger, als grün zu sein. Wenn das Bild wirkt, gibt es keinen Grund mehr, Geld für einen Filter auszugeben." }
        }
      }
    ]
  },
  {
    id: 'kara-holding-lone-inspector',
    requiresHolding: 3,
    title: { tr: "Bölgenin Tek Denetçisi İstifa Etti", en: "The Only Inspector Has Resigned", de: "Die einzige Kontrollkraft hat gekündigt" },
    description: { tr: "Siz paranın tarafını tuttukça büyüyen Kara Holding, her denetimi önceden öğreniyordu. Bölgenin tek çevre denetçisi istifa etti ve mektubunu herkese açık yayımladı.", en: "Kara Holding has grown each time you sided with the money, and it always knew about inspections in advance. The region’s only environmental inspector has resigned and made the letter public.", de: "Immer wenn Sie sich für das Geld entschieden, wuchs Kara Holding, und die Firma wusste von jeder Kontrolle im Voraus. Die einzige Person, die hier Umweltkontrollen machte, hat gekündigt und ihren Brief veröffentlicht." },
    location: { provinces: [], nationwide: true },
    tags: { pollution: ['air', 'water'] },
    sources: [
      { label: "UNEP: çevre yasaları arttı, uygulama geride (2019)", url: 'https://www.unep.org/news-and-stories/press-release/dramatic-growth-laws-protect-environment-widespread-failure-enforce', status: 'verified' }
    ],
    choices: [
      {
        text: { tr: "Bağımsız Denetim Bürosu Kur", en: "Set Up an Independent Office", de: "Eine unabhängige Behörde aufbauen" },
        effects: { budget: -100, happiness: +3, cleanliness: +13 },
        outcome: {
          what: { tr: "Yeni büro ilk ziyaretini haber vermeden yaptı. Kara Holding’in avukatları da aynı hafta aradı.", en: "The new office made its first visit without warning. Kara Holding’s lawyers called that same week.", de: "Die neue Behörde kam beim ersten Mal unangemeldet. In derselben Woche riefen die Anwälte von Kara Holding an." },
          why: { tr: "BM Çevre Programı’na göre çevre yasalarının sayısı 1972’den beri 38 katına çıktı, ama uygulanmamaları en büyük sorunlardan biri. Yasa, gidip bakan kişi kadar güçlüdür.", en: "According to the UN Environment Programme, the number of environmental laws has grown 38-fold since 1972, but failure to enforce them is one of the greatest challenges. A law is only as strong as the person who goes and looks.", de: "Laut UN-Umweltprogramm hat sich die Zahl der Umweltgesetze seit 1972 verachtunddreißigfacht, doch ihre mangelnde Durchsetzung ist eines der größten Probleme. Ein Gesetz ist nur so stark wie der Mensch, der nachsieht." }
        }
      },
      {
        text: { tr: "Bütün Denetim Raporlarını Yayımla", en: "Publish Every Inspection Report", de: "Alle Prüfberichte veröffentlichen" },
        effects: { budget: -25, happiness: +8, cleanliness: +4 },
        outcome: {
          what: { tr: "Raporlar internete kondu ve bir gecede okundu. Yeni denetçi gelene kadar yenisi yazılmadı.", en: "The reports went online and were read overnight. Until a new inspector came, no more were written.", de: "Die Berichte kamen ins Netz und wurden über Nacht gelesen. Bis jemand Neues kam, entstand kein weiterer." },
          why: { tr: "Halkın görebildiği bir rapor çekmeceye konamaz. Ama eski raporu yayımlamak, bugün ne aktığını ölçmez.", en: "A report the public can read cannot be left in a drawer. But publishing old reports does not measure what is flowing today.", de: "Ein Bericht, den alle lesen können, verschwindet nicht in der Schublade. Alte Berichte messen aber nicht, was heute fließt." }
        }
      },
      {
        text: { tr: "Şirket Kendini Denetlesin", en: "Let the Company Inspect Itself", de: "Die Firma sich selbst prüfen lassen" },
        effects: { budget: +60, happiness: -9, cleanliness: -14 },
        outcome: {
          what: { tr: "Kara Holding’in raporları hep zamanında ve tertemiz geldi. Dere ise raporlardaki kadar temiz değildi.", en: "Kara Holding’s reports always arrived on time and were always spotless. The stream was not as clean as the reports.", de: "Die Berichte von Kara Holding kamen immer pünktlich und waren immer makellos. Der Bach war es nicht." },
          why: { tr: "Kendi sınavına not veren, kötü notu saklamak için her sebebe sahiptir. Denetim ancak bir başkası yaptığında denetimdir.", en: "Whoever marks their own exam has every reason to hide a bad result. An inspection is only an inspection if somebody else does it.", de: "Wer die eigene Prüfung benotet, hat allen Grund, eine schlechte Note zu verschweigen. Eine Kontrolle ist nur dann eine, wenn jemand anderes sie macht." }
        }
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // More Türkiye crises, so a region's bag holds enough for a whole run.
  // ---------------------------------------------------------------------------
  {
    id: 'marmara-sapanca-drop',
    solvedBy: 'marmara-sapanca-basin',
    regionId: 'marmara',
    seasons: [1, 2],
    title: { tr: "Sapanca Gölü Çekiliyor", en: "Lake Sapanca Is Shrinking", de: "Der Sapanca-See schrumpft" },
    description: { tr: "Sakarya'nın içme suyunun büyük kısmını veren Sapanca Gölü kritik seviyenin altına indi. Kıyıdan metrelerce çekildi; gölden sanayi ve dolum tesisleri de su çekiyor.", en: "Lake Sapanca, which supplies most of Sakarya's drinking water, has dropped below its critical level. It has pulled back metres from the shore, and industry and bottling plants draw from it too.", de: "Der Sapanca-See, der den Großteil von Sakaryas Trinkwasser liefert, ist unter seinen kritischen Pegel gefallen. Er hat sich meterweit vom Ufer zurückgezogen, und auch Industrie und Abfüllanlagen entnehmen Wasser." },
    location: { provinces: ['Sakarya', 'Kocaeli'] },
    tags: { pollution: ['water', 'groundwater'] },
    sources: [
      { label: "Habertürk: Sapanca Gölü tarihinin en düşük seviyesine geriledi", url: 'https://www.haberturk.com/tarihinin-en-dusuk-seviyesine-geriledi-3830935', status: 'partly-verified' },
      { label: "Sakarya Büyükşehir: Sapanca Gölü'nde son 2 yılda 60 milyon metreküp su kaybı", url: 'https://www.sakarya.bel.tr/m/Haber/sapanca-golunde-son-2-yilda-60-milyon-metrekup-su-kaybi/24842', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Sanayi ve Dolum Çekimini Kıs", en: "Cut Industrial and Bottling Draws", de: "Industrie- und Abfüllentnahme drosseln" },
        effects: { budget: -40, happiness: -5, cleanliness: +15 },
        outcome: {
          what: { tr: "Sanayi ve dolum tesislerine kota kondu. Sanayi odası itiraz etti, göl düşüşü yavaşladı.", en: "Industry and bottling plants were given quotas. The chamber of industry objected, and the lake's fall slowed.", de: "Industrie und Abfüllanlagen bekamen Kontingente. Die Industriekammer protestierte, der Pegel sank langsamer." },
          why: { tr: "Kuraklıkta önce içme suyu korunur. Bir gölün kaç kişiye yeteceği yağmurdan çok, ondan kimin ne kadar çektiğine bağlıdır.", en: "In a drought, drinking water comes first. How many people a lake can serve depends less on rain than on who draws how much from it.", de: "In der Dürre hat Trinkwasser Vorrang. Wie viele Menschen ein See versorgen kann, hängt weniger vom Regen ab als davon, wer wie viel entnimmt." }
        }
      },
      {
        text: { tr: "Şebekede Kayıp-Kaçağı Azalt", en: "Fix Leaks in the Mains", de: "Lecks im Leitungsnetz beheben" },
        effects: { budget: -90, happiness: +5, cleanliness: +12 },
        outcome: {
          what: { tr: "Eski borular değişti, şebekeye giren suyun daha azı yolda kayboldu. İş yavaş ilerledi, yollar aylarca kazıldı.", en: "Old pipes were replaced and less of the water put into the network was lost on the way. Work went slowly and streets were dug up for months.", de: "Alte Rohre wurden ersetzt, weniger Wasser ging unterwegs verloren. Die Arbeiten kamen langsam voran, Straßen waren monatelang aufgerissen." },
          why: { tr: "Türkiye'de şebekeye verilen suyun önemli bir kısmı borularda kaybolur. Kaybı azaltmak gölden fazla su çekmeden daha çok insana su verir.", en: "In Türkiye a large share of the water put into the mains is lost in the pipes. Cutting losses serves more people without drawing more from the lake.", de: "In der Türkei geht ein großer Teil des eingespeisten Wassers in den Rohren verloren. Weniger Verluste versorgen mehr Menschen, ohne mehr aus dem See zu nehmen." }
        }
      },
      {
        text: { tr: "Başka Havzadan Su Getir", en: "Pipe In Water from Another Basin", de: "Wasser aus einem anderen Becken holen" },
        effects: { budget: -150, happiness: +10, cleanliness: -5 },
        outcome: {
          what: { tr: "İsale hattı için ihale açıldı. Musluklar akmaya devam etti; gölden çekim de hiç azalmadı.", en: "A tender went out for a transfer pipeline. The taps kept running, and withdrawals from the lake did not fall at all.", de: "Eine Fernleitung wurde ausgeschrieben. Die Hähne liefen weiter, und die Entnahme aus dem See sank kein bisschen." },
          why: { tr: "Su taşımak sorunu bir havzadan diğerine aktarır. Talebi değiştirmeyen her yeni kaynak, bir sonraki kuraklıkta yine yetmez.", en: "Moving water shifts the problem from one basin to another. Any new source that leaves demand unchanged will fall short again in the next drought.", de: "Wasser umzuleiten verschiebt das Problem von einem Becken ins nächste. Jede neue Quelle, die den Bedarf nicht ändert, reicht in der nächsten Dürre wieder nicht." }
        }
      }
    ]
  },
  {
    id: 'marmara-illegal-excavation',
    solvedBy: 'marmara-rubble-recycling',
    regionId: 'marmara',
    title: { tr: "Ormana Gece Hafriyat Dökülüyor", en: "Rubble Dumped in the Forest at Night", de: "Nachts Bauschutt im Wald" },
    description: { tr: "Kentsel dönüşüm hızlandı, resmi hafriyat sahalarının yarısı doldu. Kamyonlar ücret ödememek için molozu gece orman yollarına ve dere yataklarına döküyor.", en: "Urban renewal has sped up and half the official dumping sites are full. To avoid the fee, trucks tip rubble onto forest roads and into stream beds at night.", de: "Die Stadterneuerung hat Fahrt aufgenommen, die Hälfte der offiziellen Deponien ist voll. Um die Gebühr zu sparen, kippen Lastwagen nachts Schutt auf Waldwege und in Bachbetten." },
    location: { provinces: ['İstanbul'] },
    tags: { pollution: ['waste', 'landuse', 'hazard'] },
    sources: [
      { label: "Habertürk: İstanbul'da 14 hafriyat alanından 7'si tam doldu", url: 'https://www.haberturk.com/istanbulda-14-hafriyat-alanindan-7si-tam-doldu-1442766', status: 'partly-verified' },
      { label: "NTV: Beykoz'da kaçak hafriyata drone'la suçüstü (2026)", url: 'https://www.ntv.com.tr/gundem/beykozda-kacak-hafriyata-dronela-sucustu-sirket-sahibi-tutuklandi-1724856', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kamyonlara Takip Cihazı, Drone ile Denetim", en: "Track the Trucks and Patrol by Drone", de: "Lastwagen orten, per Drohne kontrollieren" },
        effects: { budget: -50, happiness: -3, cleanliness: +12 },
        outcome: {
          what: { tr: "Her kamyonun güzergâhı kayda geçti, ilk ay birkaç firma suçüstü yakalandı. Döküm sahalarında kuyruk uzadı.", en: "Every truck's route was logged and several firms were caught in the act in the first month. Queues at the dumping sites grew.", de: "Die Route jedes Lastwagens wurde erfasst, im ersten Monat wurden mehrere Firmen auf frischer Tat ertappt. An den Deponien wurden die Schlangen länger." },
          why: { tr: "Kaçak döküm, yakalanmamanın kolay olduğu yerde büyür. Taşımanın baştan sona izlenmesi, molozun nereden çıkıp nereye gittiğini belli eder.", en: "Illegal dumping grows where it is easy not to get caught. Tracking each load from start to finish shows where the rubble came from and where it went.", de: "Illegales Abkippen gedeiht dort, wo man leicht unentdeckt bleibt. Wer jede Fuhre von Anfang bis Ende verfolgt, weiß, woher der Schutt kommt und wohin er geht." }
        }
      },
      {
        text: { tr: "Yeni Döküm Sahası Aç", en: "Open New Dumping Sites", de: "Neue Deponien eröffnen" },
        effects: { budget: -80, happiness: +5, cleanliness: +5 },
        outcome: {
          what: { tr: "İki eski taş ocağı döküm sahası oldu. Kaçak döküm azaldı, ama birkaç yıl sonra onlar da dolacak.", en: "Two old quarries became dumping sites. Illegal dumping fell, but in a few years they will be full too.", de: "Zwei alte Steinbrüche wurden zu Deponien. Das illegale Abkippen ging zurück, doch in ein paar Jahren sind auch sie voll." },
          why: { tr: "Kapasite açığı kaçak dökümün sebeplerinden biridir. Ama molozun büyük kısmı kırılıp yeniden kullanılabilir; yalnız saha açmak sorunu ertelemektir.", en: "A shortage of capacity is one reason for illegal dumping. But most rubble can be crushed and reused; only opening sites puts the problem off.", de: "Fehlende Kapazität ist ein Grund für illegales Abkippen. Doch der meiste Schutt lässt sich brechen und wiederverwenden; nur Deponien zu öffnen verschiebt das Problem." }
        }
      },
      {
        text: { tr: "Yakalananı Cezalandır, Gerisine Bakma", en: "Fine Whoever Gets Caught", de: "Erwischte bestrafen, sonst nichts" },
        effects: { budget: +20, happiness: -5, cleanliness: -10 },
        outcome: {
          what: { tr: "Birkaç ceza kesildi. Ormandaki moloz yığınları ilk yağmurda dereyi doldurdu.", en: "A few fines were issued. The rubble piles in the forest washed into the stream in the first rain.", de: "Ein paar Bußgelder wurden verhängt. Die Schutthaufen im Wald spülte der erste Regen in den Bach." },
          why: { tr: "Dere yatağına dökülen moloz suyun yolunu daraltır. Ceza, temizliğin bedelinden düşükse kamyoncu için ucuz bir kestirmedir.", en: "Rubble in a stream bed narrows the water's path. If the fine is lower than the cost of doing it properly, it is a cheap shortcut for the haulier.", de: "Schutt im Bachbett verengt den Weg des Wassers. Ist die Strafe niedriger als die ordentliche Entsorgung, ist sie für den Fuhrunternehmer eine billige Abkürzung." }
        }
      }
    ]
  },
  {
    id: 'aegean-izmir-dam-drought',
    regionId: 'aegean',
    seasons: [1, 2],
    title: { tr: "Tahtalı Barajı Dibe Vurdu", en: "Tahtalı Dam Hits Bottom", de: "Der Tahtalı-Damm ist fast leer" },
    description: { tr: "İzmir'in en büyük içme suyu kaynağı Tahtalı Barajı'nda doluluk tek haneye indi. Gece su kesintileri başladı, otel ve sanayi kuyu açmak için izin istiyor.", en: "Tahtalı Dam, İzmir's largest drinking water source, is down to single digits. Night-time water cuts have begun, and hotels and industry are asking for permits to drill wells.", de: "Der Tahtalı-Damm, İzmirs größte Trinkwasserquelle, ist auf einen einstelligen Füllstand gefallen. Nächtliche Wasserabschaltungen haben begonnen, Hotels und Industrie beantragen Brunnen." },
    location: { provinces: ['İzmir'] },
    tags: { pollution: ['water', 'groundwater'] },
    sources: [
      { label: "DHA: Tahtalı Barajı'nın su seviyesi yüzde 4'ün altına düştü", url: 'https://www.dha.com.tr/foto-galeri/tahtali-barajinin-su-seviyesi-yuzde-4un-altina-dustu-2726896', status: 'partly-verified' },
      { label: "İZSU: Tahtalı yükselişe geçti, gece kesintileri sona erdi (2026)", url: 'https://izsu.gov.tr/haberler/tahtali-yukselise-gecti-gece-kesintileri-sona-erdi', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Arıtılmış Atık Suyu Sanayiye ve Yeşil Alana Ver", en: "Send Treated Wastewater to Industry and Parks", de: "Gereinigtes Abwasser an Industrie und Parks" },
        effects: { budget: -110, happiness: +5, cleanliness: +15 },
        outcome: {
          what: { tr: "Büyük arıtmadan çıkan su organize sanayi ve parklara bağlandı. Barajdan çekilen suyun bir kısmı içmeye kaldı.", en: "Water from the big treatment plant was piped to the industrial zone and parks. Part of what used to come from the dam was left for drinking.", de: "Wasser aus dem großen Klärwerk wurde zum Industriegebiet und in die Parks geleitet. Ein Teil dessen, was sonst aus dem Damm kam, blieb für Trinkwasser." },
          why: { tr: "Her işe içme suyu kalitesinde su gerekmez. Arıtılmış suyu soğutmaya ve sulamaya vermek, barajı yalnız içme suyu için ayırır.", en: "Not every use needs drinking-quality water. Using treated water for cooling and irrigation keeps the dam for drinking alone.", de: "Nicht jede Nutzung braucht Trinkwasserqualität. Gereinigtes Wasser für Kühlung und Bewässerung hält den Damm fürs Trinken frei." }
        }
      },
      {
        text: { tr: "Kesintiyi Sürdür, Tasarruf Kampanyası Yap", en: "Keep the Cuts, Run a Savings Campaign", de: "Abschaltungen fortsetzen, Sparkampagne" },
        effects: { budget: -20, happiness: -12, cleanliness: +8 },
        outcome: {
          what: { tr: "Kesintiler aylarca sürdü. Tüketim düştü, öfke arttı; yağmur gelince kampanya unutuldu.", en: "The cuts went on for months. Consumption fell and anger rose; when the rain came, the campaign was forgotten.", de: "Die Abschaltungen dauerten Monate. Der Verbrauch sank, der Ärger stieg; als der Regen kam, war die Kampagne vergessen." },
          why: { tr: "Kesinti en hızlı tasarruftur ama en adaletsiz olanıdır: depolu sitede su akar, eski mahallede akmaz. Kalıcı değişiklik bırakmaz.", en: "Cuts are the fastest saving but the least fair: blocks with tanks still have water, old neighbourhoods do not. They leave no lasting change.", de: "Abschaltungen sparen am schnellsten, aber am ungerechtesten: Wohnanlagen mit Tank haben Wasser, alte Viertel nicht. Dauerhaft ändern sie nichts." }
        }
      },
      {
        text: { tr: "Otellere ve Sanayiye Kuyu İzni Ver", en: "Let Hotels and Industry Drill Wells", de: "Hotels und Industrie Brunnen erlauben" },
        effects: { budget: +30, happiness: +8, cleanliness: -15 },
        outcome: {
          what: { tr: "Yüzlerce kuyu açıldı, şikâyetler kesildi. Kıyıdaki kuyularda bir yıl sonra su tuzlanmaya başladı.", en: "Hundreds of wells were drilled and the complaints stopped. A year later, water in the coastal wells began turning salty.", de: "Hunderte Brunnen wurden gebohrt, die Beschwerden verstummten. Ein Jahr später wurde das Wasser in den Küstenbrunnen salzig." },
          why: { tr: "Kıyıda yeraltı suyu fazla çekilince deniz suyu akifere girer. Bu tuzlanma yıllarca geri dönmez; barajın sorunu kuyuya taşınmış olur.", en: "When coastal groundwater is overpumped, seawater moves into the aquifer. That salting takes years to undo; the dam's problem has moved into the wells.", de: "Wird an der Küste zu viel Grundwasser gepumpt, dringt Meerwasser in den Grundwasserleiter ein. Diese Versalzung ist jahrelang nicht umkehrbar; das Problem des Damms ist in die Brunnen gewandert." }
        }
      }
    ]
  },
  {
    id: 'aegean-gulluk-fish-farms',
    solvedBy: 'aegean-offshore-aquaculture',
    regionId: 'aegean',
    seasons: [1],
    title: { tr: "Güllük Körfezi'nde Kafesler", en: "Fish Cages in Güllük Bay", de: "Fischkäfige in der Bucht von Güllük" },
    description: { tr: "Güllük Körfezi'nde balık çiftliklerinin bir kısmı açığa taşındı, bir kısmı hâlâ koylarda. Kafeslerin çevresinde su bulanık, kıyıda yeşil yosun; pansiyoncular tatilcinin denize girmek istemediğini söylüyor.", en: "Some of the fish farms in Güllük Bay have moved offshore; others are still in the coves. The water around the cages is murky and green weed lines the shore; guesthouse owners say holidaymakers will not swim.", de: "Ein Teil der Fischfarmen in der Bucht von Güllük ist aufs offene Meer gezogen, andere liegen noch in den Buchten. Um die Käfige ist das Wasser trüb, am Ufer liegen grüne Algen; Pensionswirte sagen, die Urlauber wollen nicht ins Wasser." },
    location: { provinces: ['Muğla'] },
    tags: { pollution: ['marine', 'water'] },
    sources: [
      { label: "CNN Türk: Güllük Körfezi'nin balık çiftliği kabusu (2009)", url: 'https://www.cnnturk.com/turkiye/gulluk-korfezinin-balik-ciftligi-kabusu-141160', status: 'partly-verified' },
      { label: "Zenodo: Güllük Körfezi'nde ötrofikasyon ve biyoçeşitlilik izleme raporu (2007-2010 ölçümleri)", url: 'https://zenodo.org/records/14625494', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Koyda Kalan Kafesleri Kaldır", en: "Clear the Last Cages from the Coves", de: "Die letzten Käfige aus den Buchten holen" },
        effects: { budget: -60, happiness: -5, cleanliness: +15 },
        outcome: {
          what: { tr: "Kalan çiftlikler de açığa taşındı. Koylar berraklaştı, üreticiler yakıt masrafından şikâyet etti.", en: "The remaining farms were moved offshore as well. The coves cleared up, and the producers complained about fuel costs.", de: "Auch die übrigen Farmen wurden vor die Küste verlegt. Die Buchten klärten sich, die Züchter klagten über Treibstoffkosten." },
          why: { tr: "Yem artığı ve dışkı, suyun az yenilendiği kapalı koylarda birikir. Akıntılı açık suda aynı yük seyrelir.", en: "Leftover feed and droppings build up in enclosed coves where water is rarely renewed. In open water with currents, the same load is diluted.", de: "Futterreste und Ausscheidungen sammeln sich in geschlossenen Buchten mit wenig Wasseraustausch. Im offenen Wasser mit Strömung verdünnt sich dieselbe Last." }
        }
      },
      {
        text: { tr: "Körfeze Üretim Tavanı Koy", en: "Cap Production in the Bay", de: "Produktionsobergrenze für die Bucht" },
        effects: { budget: -20, happiness: -10, cleanliness: +10 },
        outcome: {
          what: { tr: "Yeni çiftlik izni durdu, mevcutların kapasitesi sınırlandı. Bölgede balıkçılıkta çalışanlar iş kaybından korktu.", en: "New farm permits stopped and existing ones were capped. People working in fish farming feared for their jobs.", de: "Neue Genehmigungen wurden gestoppt, bestehende gedeckelt. Die Beschäftigten der Fischzucht fürchteten um ihre Arbeit." },
          why: { tr: "Bir körfezin taşıyabileceği yükün sınırı vardır. Sınır aşıldıktan sonra her yeni kafes, eskilerin de verimini düşürür.", en: "A bay can carry only so much. Once that limit is passed, every new cage lowers the yield of the old ones too.", de: "Eine Bucht kann nur eine bestimmte Last tragen. Ist die Grenze überschritten, senkt jeder neue Käfig auch den Ertrag der alten." }
        }
      },
      {
        text: { tr: "İhracat Geliri Önemli, Büyüsün", en: "Exports Matter, Let It Grow", de: "Export zählt, weiter wachsen lassen" },
        effects: { budget: +60, happiness: +5, cleanliness: -15 },
        outcome: {
          what: { tr: "Yeni kafesler kuruldu, ihracat arttı. Yazın iki koyda balık ölümü oldu, turizm acenteleri koyları programdan çıkardı.", en: "New cages went in and exports rose. In summer fish died in two coves, and tour operators dropped the coves from their programmes.", de: "Neue Käfige kamen hinzu, der Export stieg. Im Sommer starben in zwei Buchten Fische, Reiseveranstalter strichen die Buchten aus dem Programm." },
          why: { tr: "Fazla besin suyun oksijenini yaz sıcağında tüketir. Bir sektörün büyümesi, aynı suyu kullanan diğerini küçültebilir.", en: "Too many nutrients use up the water's oxygen in summer heat. One industry's growth can shrink another that uses the same water.", de: "Zu viele Nährstoffe zehren in der Sommerhitze den Sauerstoff auf. Das Wachstum einer Branche kann eine andere schrumpfen lassen, die dasselbe Wasser nutzt." }
        }
      }
    ]
  },
  {
    id: 'mediterranean-pesticide-border',
    solvedBy: 'mediterranean-residue-lab',
    regionId: 'mediterranean',
    title: { tr: "Biber Sınırdan Döndü", en: "Peppers Turned Back at the Border", de: "Paprika an der Grenze abgewiesen" },
    description: { tr: "Avrupa'ya gönderilen biber ve limon, pestisit kalıntısı yüzünden yine sınırdan döndü. İhracatçılar zarar ediyor; dönen ürünün iç pazarda satıldığı konuşuluyor.", en: "Peppers and lemons sent to Europe have been turned back at the border again for pesticide residues. Exporters are losing money, and people say the returned produce is sold at home.", de: "Nach Europa geschickte Paprika und Zitronen wurden an der Grenze erneut wegen Pestizidrückständen abgewiesen. Die Exporteure verlieren Geld, und es heißt, die zurückgewiesene Ware werde im Inland verkauft." },
    location: { provinces: ['Antalya', 'Mersin'] },
    tags: { pollution: ['soil', 'water'] },
    sources: [
      { label: "Bianet: Türkiye pestisit nedeniyle ürünleri en çok dönen ikinci ülke oldu", url: 'https://bianet.org/haber/turkiye-pestisit-nedeniyle-urunleri-en-cok-donen-ikinci-ulke-oldu-303508', status: 'partly-verified' },
      { label: "Dünya: Türkiye, en çok pestisit bildirimi alan ikinci ülke", url: 'https://www.dunya.com/sektorler/gida/gida-ihracatinda-alarm-turkiye-en-cok-pestisit-bildirimi-alan-ikinci-ulke-haberi-810673', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Hasat Öncesi Kalıntı Testi ve Ziraat Danışmanı", en: "Pre-Harvest Testing and Farm Advisers", de: "Rückstandstests vor der Ernte und Beratung" },
        effects: { budget: -60, happiness: +5, cleanliness: +9 },
        outcome: {
          what: { tr: "Seralara ücretsiz test ve danışman geldi. Üreticiler ilacın ne zaman, ne kadar atılacağını öğrendi; ret sayısı düştü.", en: "Greenhouses got free testing and advisers. Growers learned when and how much to spray, and rejections fell.", de: "Die Gewächshäuser bekamen kostenlose Tests und Berater. Die Bauern lernten, wann und wie viel sie spritzen dürfen, die Ablehnungen gingen zurück." },
          why: { tr: "Kalıntının önemli bir sebebi ilacın hasattan çok kısa süre önce atılmasıdır. Bekleme süresine uymak, ilacı bırakmadan da kalıntıyı düşürür.", en: "A major cause of residues is spraying too close to harvest. Keeping to the waiting period cuts residues without giving up spraying.", de: "Eine Hauptursache für Rückstände ist zu spätes Spritzen vor der Ernte. Wer die Wartezeit einhält, senkt die Rückstände, ohne aufs Spritzen zu verzichten." }
        }
      },
      {
        text: { tr: "Yasaklı İlaç Satışını Denetle", en: "Crack Down on Banned Pesticide Sales", de: "Verkauf verbotener Mittel kontrollieren" },
        effects: { budget: -30, happiness: -8, cleanliness: +14 },
        outcome: {
          what: { tr: "Birkaç bayide yasaklı ilaç bulundu, ruhsatlar iptal edildi. Üreticiler ucuz ilaç bulamamaktan şikâyet etti.", en: "Banned products were found at several dealers and their licences were revoked. Growers complained they could no longer find cheap pesticides.", de: "Bei mehreren Händlern wurden verbotene Mittel gefunden und Lizenzen entzogen. Die Bauern klagten, keine billigen Mittel mehr zu bekommen." },
          why: { tr: "Bildirimlerin bir kısmı Türkiye'de de yasaklı maddelerden kaynaklanıyor. Bu maddeler bayiden geçmeden seraya ulaşamaz.", en: "Some notifications come from substances that are banned in Türkiye too. Those cannot reach a greenhouse without passing through a dealer.", de: "Manche Meldungen betreffen Stoffe, die auch in der Türkei verboten sind. Diese gelangen nur über einen Händler ins Gewächshaus." }
        }
      },
      {
        text: { tr: "Dönen Ürünü İç Pazara Yönlendir", en: "Send the Returns to the Home Market", de: "Rücklieferungen im Inland verkaufen" },
        effects: { budget: +40, happiness: -10, cleanliness: -10 },
        outcome: {
          what: { tr: "İhracatçının zararı azaldı. Bir tüketici derneği semt pazarından aldığı biberleri test ettirip sonucu yayımladı.", en: "The exporters' losses shrank. A consumer group had peppers from a street market tested and published the results.", de: "Die Verluste der Exporteure sanken. Ein Verbraucherverband ließ Paprika vom Wochenmarkt testen und veröffentlichte das Ergebnis." },
          why: { tr: "Avrupa'nın reddettiği ürün, yurt içindeki tüketici için daha güvenli değildir. Ürünü içeriye yönlendirmek yalnızca yiyen kişiyi değiştirir.", en: "Produce that Europe rejects is no safer for consumers at home. Sending it to the home market only changes who eats it.", de: "Ware, die Europa ablehnt, ist für Verbraucher im Inland nicht sicherer. Sie im Inland zu verkaufen ändert nur, wer sie isst." }
        }
      }
    ]
  },
  {
    id: 'anatolian-sultan-marsh',
    regionId: 'anatolian',
    seasons: [1, 2],
    title: { tr: "Sultan Sazlığı Kuruyor", en: "Sultan Marshes Are Drying Out", de: "Die Sultan-Sümpfe trocknen aus" },
    description: { tr: "Kayseri'deki Sultan Sazlığı alanının büyük kısmını kaybetti. Turnaların konakladığı Yay Gölü çatlak bir tuz düzlüğüne döndü; çevredeki kuyular yeraltı suyunu çekiyor.", en: "Kayseri's Sultan Marshes have lost most of their area. Yay Lake, where cranes stop over, has turned into a cracked salt flat, and the wells around it draw down the groundwater.", de: "Die Sultan-Sümpfe bei Kayseri haben den Großteil ihrer Fläche verloren. Der Yay-See, Rastplatz der Kraniche, ist zu einer rissigen Salzfläche geworden; die Brunnen ringsum ziehen das Grundwasser ab." },
    location: { provinces: ['Kayseri'] },
    tags: { pollution: ['biodiversity', 'groundwater'] },
    sources: [
      { label: "Hürriyet: 60 yılda 70'e yakın göl kurudu, Sultan Sazlığı alanının %60'ını kaybetti", url: 'https://www.hurriyet.com.tr/seyahat/60-yilda-70e-yakin-gol-kurudu-41628196', status: 'partly-verified' },
      { label: "Türkiye Gazetesi: Sultan Sazlığı'ndaki Yay Gölü çöle döndü", url: 'https://www.turkiyegazetesi.com.tr/yasam/sultan-sazligindaki-yay-golu-cole-dondu-800019', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Havzadaki Kaçak Kuyuları Kapat", en: "Seal the Illegal Wells in the Basin", de: "Illegale Brunnen im Becken schließen" },
        effects: { budget: -40, happiness: -18, cleanliness: +18 },
        outcome: {
          what: { tr: "Yüzlerce ruhsatsız kuyu mühürlendi. Köylerde öfke büyüdü; bir yıl sonra sazlığın kenarında su yeniden göründü.", en: "Hundreds of unlicensed wells were sealed. Anger grew in the villages; a year later water showed up again at the marsh's edge.", de: "Hunderte nicht genehmigte Brunnen wurden versiegelt. In den Dörfern wuchs der Zorn; ein Jahr später stand am Rand des Sumpfes wieder Wasser." },
          why: { tr: "Sazlık yağmurla birlikte yeraltından beslenir. Çevredeki kuyular o akışı kesince yağışlı yıllar bile alanı kurtarmaya yetmez.", en: "The marsh is fed from below as well as by rain. Once the surrounding wells cut that flow, even wet years are not enough to save it.", de: "Der Sumpf wird nicht nur vom Regen, sondern auch von unten gespeist. Schneiden die Brunnen ringsum diesen Zufluss ab, retten ihn selbst nasse Jahre nicht." }
        }
      },
      {
        text: { tr: "Barajdan Su Takviyesi Yap", en: "Top It Up from the Dam", de: "Mit Wasser aus dem Damm auffüllen" },
        effects: { budget: -90, happiness: +5, cleanliness: +10 },
        outcome: {
          what: { tr: "Sazlığa her yıl kanalla su verilmeye başlandı. Turnalar döndü; aynı su çiftçinin payından eksildi.", en: "Water began to be sent to the marsh by canal every year. The cranes came back; that water came out of the farmers' share.", de: "Der Sumpf bekam jedes Jahr Wasser über einen Kanal. Die Kraniche kehrten zurück; das Wasser fehlte im Anteil der Bauern." },
          why: { tr: "Takviye sazlığı yaşatır ama onu bir sulama kanalına bağımlı kılar. Kuraklık yılında ilk kesilen su, kuşların suyu olur.", en: "A top-up keeps the marsh alive but makes it depend on an irrigation canal. In a drought year, the birds' water is the first to be cut.", de: "Die Zufuhr hält den Sumpf am Leben, macht ihn aber von einem Bewässerungskanal abhängig. Im Dürrejahr wird das Wasser der Vögel als erstes gekürzt." }
        }
      },
      {
        text: { tr: "Tarım Önce Gelir", en: "Farming Comes First", de: "Die Landwirtschaft geht vor" },
        effects: { budget: +10, happiness: +5, cleanliness: -15 },
        outcome: {
          what: { tr: "Kuyular çalışmaya devam etti. Bu bahar turnalar sazlığa uğramadı.", en: "The wells kept pumping. This spring the cranes did not stop at the marsh.", de: "Die Brunnen pumpten weiter. In diesem Frühjahr machten die Kraniche keine Rast am Sumpf." },
          why: { tr: "Bir sulak alan kaybolunca yalnız kuş gitmez: taban suyu düşer, toz fırtınası artar, kuyular derinleşir.", en: "When a wetland is lost, it is not only the birds that go: the water table drops, dust storms grow and the wells go deeper.", de: "Verschwindet ein Feuchtgebiet, gehen nicht nur die Vögel: Der Grundwasserspiegel sinkt, Staubstürme nehmen zu, die Brunnen werden tiefer." }
        }
      }
    ]
  },
  {
    id: 'blacksea-cerattepe-mine',
    regionId: 'blacksea',
    title: { tr: "Cerattepe'de Maden Tartışması", en: "The Cerattepe Mine Dispute", de: "Streit um die Mine in Cerattepe" },
    description: { tr: "Artvin'in hemen üstündeki Cerattepe'de bakır madeni için yeni izin istendi. Şehrin su kaynakları ormanın içinden doğuyor; mahkeme önceki ÇED olumlu kararını iptal etmişti.", en: "A new permit has been requested for a copper mine at Cerattepe, just above Artvin. The town's water springs rise inside that forest, and a court had annulled the earlier environmental approval.", de: "Für eine Kupfermine in Cerattepe direkt über Artvin wurde eine neue Genehmigung beantragt. Die Quellen der Stadt entspringen in diesem Wald, und ein Gericht hatte die frühere Umweltgenehmigung aufgehoben." },
    location: { provinces: ['Artvin'] },
    tags: { pollution: ['water', 'landuse', 'biodiversity'] },
    sources: [
      { label: "Medyascope: Cerattepe'de madencilik için verilen ÇED olumlu kararı iptal edildi (2024)", url: 'https://medyascope.tv/2024/07/22/cerattepede-madencilik-faaliyeti-icin-verilen-ced-olumlu-karari-iptal-edildi/', status: 'partly-verified' },
      { label: "Bianet: Danıştay Cerattepe'de madenin önünü açtı (2017)", url: 'https://bianet.org/haber/danistay-cerrattepe-de-madenin-onunu-acti-188068', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Mahkeme Kararına Uy, İzni Verme", en: "Follow the Ruling, Refuse the Permit", de: "Dem Urteil folgen, keine Genehmigung" },
        effects: { budget: -60, happiness: -6, cleanliness: +12 },
        outcome: {
          what: { tr: "İzin verilmedi, şirket tazminat davası açtı. Artvin'in bir kısmı meydanda kutladı; madende iş bekleyenler kızdı.", en: "The permit was refused and the company sued for damages. Part of Artvin celebrated in the square; those hoping for mine jobs were angry.", de: "Die Genehmigung wurde verweigert, die Firma klagte auf Schadenersatz. Ein Teil Artvins feierte auf dem Platz; wer auf Arbeit in der Mine gehofft hatte, war wütend." },
          why: { tr: "Bir şehrin içme suyunun doğduğu yerde açık maden, telafisi en zor riski alır. Su kaynağı bir kez kirlenirse yerine yenisi bulunamayabilir.", en: "An open mine where a town's drinking water rises takes the hardest risk to undo. Once a spring is polluted, there may be no replacement.", de: "Ein Tagebau dort, wo das Trinkwasser einer Stadt entspringt, geht das am schwersten umkehrbare Risiko ein. Ist eine Quelle einmal verschmutzt, gibt es womöglich keinen Ersatz." }
        }
      },
      {
        text: { tr: "Bağımsız Su İzlemesiyle İzin Ver", en: "Allow It with Independent Water Monitoring", de: "Mit unabhängiger Wasserüberwachung erlauben" },
        dirty: false, // allowed only under strict terms
        effects: { budget: +70, happiness: -12, cleanliness: -5 },
        outcome: {
          what: { tr: "Maden çalıştı, kaynaklara izleme istasyonu kondu. İlk yağışlı ayda iki kaynakta bulanıklık ölçüldü.", en: "The mine went to work and monitoring stations went onto the springs. In the first wet month, two springs showed turbidity.", de: "Die Mine nahm die Arbeit auf, an den Quellen wurden Messstationen aufgestellt. Im ersten regnerischen Monat zeigten zwei Quellen Trübung." },
          why: { tr: "İzleme sorunu görür, durdurmaz. Asit maden drenajı başladığında, madenin ömründen uzun sürebilir.", en: "Monitoring sees a problem; it does not stop it. Once acid mine drainage starts, it can outlast the mine itself.", de: "Überwachung erkennt ein Problem, sie stoppt es nicht. Hat saures Grubenwasser einmal begonnen, kann es die Mine selbst überdauern." }
        }
      },
      {
        text: { tr: "Kararı Yeni ÇED'e Bırak", en: "Leave It to a New Assessment", de: "Einer neuen Prüfung überlassen" },
        effects: { budget: -20, happiness: +5, cleanliness: +5 },
        outcome: {
          what: { tr: "Yeni bir ÇED süreci başladı ve kepçeler durdu. Artvin nefes aldı, konu iki yıl daha mahkemelerde kalacak gibi görünüyor.", en: "A new assessment began and the diggers stopped. Artvin breathed out, though the matter looks set to stay in the courts for two more years.", de: "Ein neues Prüfverfahren begann, die Bagger standen still. Artvin atmete auf, auch wenn die Sache wohl noch zwei Jahre vor Gericht bleibt." },
          why: { tr: "Ertelemek kavgayı bitirmez ama geri dönüşü olmayan bir kararı da vermez. Uzayan belirsizlik şirkete de şehre de bedel ödetir.", en: "Postponing does not end the dispute, but it does not take an irreversible decision either. The longer the uncertainty lasts, the more it costs both the company and the town.", de: "Aufschieben beendet den Streit nicht, trifft aber auch keine unumkehrbare Entscheidung. Je länger die Unsicherheit dauert, desto mehr kostet sie Firma und Stadt." }
        }
      }
    ]
  },
  {
    id: 'eastern-van-lake-sewage',
    solvedBy: 'eastern-van-lake-treatment',
    regionId: 'eastern',
    seasons: [1, 2],
    title: { tr: "Van Gölü'nde Yosunlaşma", en: "Algae Bloom on Lake Van", de: "Algenblüte im Vansee" },
    description: { tr: "Van Gölü'nün Erciş kıyısında yeşil yosun ve kötü koku başladı. Şehirlerin atık suyunun büyük kısmı arıtılmadan göle gidiyor; göl kapalı havza, kirlilik dışarı akamıyor.", en: "Green algae and a bad smell have appeared on Lake Van's shore at Erciş. Much of the towns' wastewater reaches the lake untreated, and in a closed basin the pollution has no way out.", de: "Am Ufer des Vansees bei Erciş sind grüne Algen und übler Geruch aufgetreten. Ein großer Teil des städtischen Abwassers gelangt ungeklärt in den See, und in einem abflusslosen Becken kann die Verschmutzung nicht abfließen." },
    location: { provinces: ['Van', 'Bitlis'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "Bianet: Van Gölü'nde kuraklık ve kirlilik kritik seviyede", url: 'https://bianet.org/haber/van-golu-nde-kuraklik-ve-kirlilik-kritik-seviyede-266168', status: 'partly-verified' },
      { label: "Halk TV: Van Gölü'nde yosunlaşma tehlikesi", url: 'https://halktv.com.tr/gundem/van-golunde-yosunlasma-tehlikesi-687035h', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kıyı Kentlerine İleri Arıtma", en: "Advanced Treatment for the Lakeside Towns", de: "Weitergehende Klärung für die Uferstädte" },
        effects: { budget: -150, happiness: -5, cleanliness: +20 },
        outcome: {
          what: { tr: "Van ve Erciş'te arıtmalar azot ve fosfor giderecek şekilde yenilendi. Su faturalarına arıtma bedeli eklendi; yosun bu yaz azaldı, göl birkaç yılda toparlanacak.", en: "The plants in Van and Erciş were upgraded to remove nitrogen and phosphorus. Water bills went up to pay for it; algae were fewer this summer, and the lake will need a few years.", de: "Die Klärwerke in Van und Erciş wurden für die Entfernung von Stickstoff und Phosphor ausgebaut. Die Wasserrechnungen stiegen; diesen Sommer gab es weniger Algen, der See braucht ein paar Jahre." },
          why: { tr: "Kapalı bir gölde giren her şey kalır. Yosunu besleyen azot ve fosfor kaynağında kesilmedikçe yüzey temizliği geçicidir.", en: "In a closed lake, whatever comes in stays. Unless the nitrogen and phosphorus feeding the algae are cut at the source, cleaning the surface is temporary.", de: "In einem abflusslosen See bleibt alles, was hineinkommt. Solange Stickstoff und Phosphor nicht an der Quelle gestoppt werden, ist jede Oberflächenreinigung vorübergehend." }
        }
      },
      {
        text: { tr: "Gemi Sintine Denetimine Başla", en: "Start Checking Ships' Bilge Water", de: "Bilgenwasser der Schiffe kontrollieren" },
        effects: { budget: -30, happiness: 0, cleanliness: +8 },
        outcome: {
          what: { tr: "Feribot ve teknelere atık alım noktası kuruldu. Yağ lekeleri azaldı, yosun aynı kaldı.", en: "A waste reception point was set up for ferries and boats. Oil slicks became rarer; the algae stayed the same.", de: "Für Fähren und Boote wurde eine Annahmestelle eingerichtet. Ölflecken wurden seltener, die Algen blieben." },
          why: { tr: "Sintine kirliliği gerçek bir tehdit ama yosunun ana kaynağı değil. Ucuz ve görünür adım, ana yükü kaldırmaz.", en: "Bilge pollution is a real threat but not the main source of the algae. A cheap, visible step does not remove the main load.", de: "Bilgenwasser ist eine echte Gefahr, aber nicht die Hauptquelle der Algen. Ein billiger, sichtbarer Schritt beseitigt die Hauptlast nicht." }
        }
      },
      {
        text: { tr: "Göl Büyük, Kendini Temizler", en: "The Lake Is Big, It Cleans Itself", de: "Der See ist groß, er reinigt sich selbst" },
        effects: { budget: 0, happiness: -10, cleanliness: -15 },
        outcome: {
          what: { tr: "Ertesi yaz yosun başka kıyılarda da göründü. İnci kefali avcıları ağlarda daha az balık buldu.", en: "The next summer the algae showed up on other shores too. Pearl mullet fishers found fewer fish in their nets.", de: "Im nächsten Sommer zeigten sich die Algen auch an anderen Ufern. Die Fischer fanden weniger Perlkarpfen in den Netzen." },
          why: { tr: "Büyük göller yavaş kirlenir ama daha da yavaş temizlenir. Van Gölü'nde biyolojik döngü yavaş işler, kirliliğin etkisi uzun sürer.", en: "Big lakes get polluted slowly but clean up even more slowly. In Lake Van the biological cycle is slow, so the effects of pollution linger.", de: "Große Seen verschmutzen langsam, reinigen sich aber noch langsamer. Im Vansee läuft der biologische Kreislauf träge, die Folgen der Verschmutzung halten lange an." }
        }
      }
    ]
  },
  {
    id: 'eastern-ilic-heap-leach',
    solvedBy: 'eastern-mine-waste-safety',
    regionId: 'eastern',
    title: { tr: "İliç'te Liç Yığını Kaydı", en: "The Heap Leach Slide at İliç", de: "Der Haldenrutsch von İliç" },
    description: { tr: "Erzincan İliç'teki altın madeninde siyanürle işlenen cevher yığını kaydı, işçiler toprak altında kaldı. Yığının Fırat'a yakınlığı nedeniyle suya karışma korkusu var; bölgedeki diğer liç sahaları da sorgulanıyor.", en: "At the gold mine in İliç, Erzincan, a heap of cyanide-leached ore slid and buried workers. Because it sits close to the Euphrates, people fear it will reach the water, and other leach sites in the region are being questioned.", de: "In der Goldmine von İliç bei Erzincan ist eine mit Zyanid ausgelaugte Erzhalde abgerutscht und hat Arbeiter verschüttet. Weil sie nahe am Euphrat liegt, fürchtet man um das Wasser, und andere Laugungsanlagen der Region werden hinterfragt." },
    location: { provinces: ['Erzincan'] },
    tags: { pollution: ['hazard', 'water', 'soil'] },
    sources: [
      { label: "Vikipedi: İliç maden kazası (2024)", url: 'https://tr.wikipedia.org/wiki/%C4%B0li%C3%A7_maden_kazas%C4%B1', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Bütün Liç Sahalarını Bağımsız Denetle", en: "Independent Inspection of Every Leach Site", de: "Alle Laugungsanlagen unabhängig prüfen" },
        effects: { budget: -90, happiness: -6, cleanliness: +15 },
        outcome: {
          what: { tr: "Bölgedeki liç sahaları geçici durduruldu, eğim ve sızdırmazlık ölçüldü. İki sahada çatlak bulundu; durdurulan sahalarda işçiler ücretsiz izne çıkarıldı.", en: "Leach sites in the region were halted and their slopes and liners measured. Cracks were found at two of them; workers at the halted sites were sent on unpaid leave.", de: "Die Laugungsanlagen der Region wurden vorübergehend gestoppt, Böschungen und Abdichtungen vermessen. An zwei Anlagen fand man Risse; die Arbeiter der gestoppten Anlagen wurden unbezahlt freigestellt." },
          why: { tr: "Bir yığın kaydıysa aynı yöntemle yapılmış diğerleri de soru işaretidir. Kazadan sonra yapılan denetim, bir sonraki kazayı önlemek için yapılır.", en: "If one heap slid, the others built the same way are in question too. An inspection after an accident is there to prevent the next one.", de: "Ist eine Halde abgerutscht, stehen auch die anderen gleicher Bauart infrage. Eine Prüfung nach einem Unglück soll das nächste verhindern." }
        }
      },
      {
        text: { tr: "Fırat Boyunca Su Ölçümünü Sıklaştır", en: "Step Up Water Testing on the Euphrates", de: "Wassermessungen am Euphrat verstärken" },
        effects: { budget: -40, happiness: +5, cleanliness: +6 },
        outcome: {
          what: { tr: "Nehir boyunca her gün numune alındı ve sonuçlar yayımlandı. Madenin geleceği belirsiz kaldı.", en: "Samples were taken daily along the river and the results were published. The mine's future stayed unclear.", de: "Entlang des Flusses wurden täglich Proben genommen und veröffentlicht. Die Zukunft der Mine blieb offen." },
          why: { tr: "Açık ölçüm paniği azaltır ve bir sızıntıyı erken yakalar. Ama yığının kendisine dokunmadıkça risk yerinde durur.", en: "Open testing calms panic and catches a leak early. But as long as the heap itself is left alone, the risk stays where it is.", de: "Offene Messungen dämpfen Panik und erkennen ein Leck früh. Doch solange die Halde selbst unangetastet bleibt, bleibt auch das Risiko." }
        }
      },
      {
        text: { tr: "Madeni Hızla Yeniden Aç", en: "Reopen the Mine Quickly", de: "Die Mine schnell wieder öffnen" },
        effects: { budget: +70, happiness: -15, cleanliness: -12 },
        outcome: {
          what: { tr: "Üretim kısa sürede başladı, ilçede işler geri döndü. Aileler soruşturmanın bitmesini beklemeden açılmasına tepki gösterdi.", en: "Production restarted quickly and jobs came back to the district. Families protested that it reopened before the investigation had ended.", de: "Die Förderung lief bald wieder an, die Arbeitsplätze kehrten zurück. Die Familien protestierten, dass sie vor Ende der Ermittlungen wieder öffnete." },
          why: { tr: "Bir kazanın sebebi bilinmeden aynı yöntemle devam etmek, aynı kazayı yeniden denemektir.", en: "Carrying on with the same method before knowing why the accident happened is trying the same accident again.", de: "Mit derselben Methode weiterzumachen, bevor die Ursache bekannt ist, heißt, dasselbe Unglück noch einmal zu versuchen." }
        }
      }
    ]
  },
  {
    id: 'southeastern-batman-oil-leak',
    solvedBy: 'southeastern-pipeline-monitoring',
    regionId: 'southeastern',
    title: { tr: "Boru Hattından Dereye Petrol", en: "Oil from the Pipeline into the Stream", de: "Öl aus der Pipeline im Bach" },
    description: { tr: "Batman'da ham petrol boru hattından sızan petrol dereye karıştı. Hat eski ve bu, son yıllardaki ilk sızıntı değil.", en: "Crude oil leaking from a pipeline in Batman has reached a stream. The line is old, and this is not the first leak in recent years.", de: "In Batman ist Rohöl aus einer Pipeline in einen Bach gelangt. Die Leitung ist alt, und es ist nicht das erste Leck der letzten Jahre." },
    location: { provinces: ['Batman'] },
    tags: { pollution: ['water', 'soil', 'energy'] },
    sources: [
      { label: "NTV: Batman'da boru hattından sızan petrol dereye karıştı", url: 'https://www.ntv.com.tr/turkiye/galeri-batmanda-boru-hattindan-sizan-petrol-dereye-karisti,AVBfBpEWCUWByR3kf2dwNw', status: 'partly-verified' },
      { label: "BOTAŞ: Batman-Dörtyol hattındaki sızıntıya ilişkin basın açıklaması (2023)", url: 'https://botas.gov.tr/uploads/dosyaYoneticisi/989164-23.03.2023-tarihli-bota%C5%9F-basin-a%C3%A7iklamasi.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Eski Hattı Yenile, Kaçak Algılama Kur", en: "Replace the Old Line, Add Leak Detection", de: "Alte Leitung erneuern, Leckerkennung einbauen" },
        effects: { budget: -120, happiness: +2, cleanliness: +15 },
        outcome: {
          what: { tr: "Riskli bölümler değişti, basınç sensörleri kondu. Bir sonraki küçük sızıntı dakikalar içinde fark edildi.", en: "The risky sections were replaced and pressure sensors installed. The next small leak was noticed within minutes.", de: "Die riskanten Abschnitte wurden ersetzt, Drucksensoren eingebaut. Das nächste kleine Leck wurde binnen Minuten bemerkt." },
          why: { tr: "Sızıntının zararı, ne kadar süre fark edilmediğiyle büyür. Eski hatta tekrar eden sızıntı bir kaza değil, bakım açığıdır.", en: "The damage from a leak grows with how long it goes unnoticed. Repeated leaks on an old line are not accidents but a maintenance gap.", de: "Der Schaden eines Lecks wächst mit der Zeit, in der es unbemerkt bleibt. Wiederholte Lecks an einer alten Leitung sind keine Unfälle, sondern eine Wartungslücke." }
        }
      },
      {
        text: { tr: "Dereyi Temizle, Hattı Onar", en: "Clean the Stream, Patch the Line", de: "Bach reinigen, Leitung flicken" },
        effects: { budget: -50, happiness: +8, cleanliness: +5 },
        outcome: {
          what: { tr: "Bariyerler kuruldu, petrol toplandı, hasarlı boru değişti. Hattın geri kalanı aynı yaşta.", en: "Booms went up, the oil was collected and the damaged pipe replaced. The rest of the line is just as old.", de: "Ölsperren wurden gesetzt, das Öl eingesammelt, das beschädigte Rohr ersetzt. Der Rest der Leitung ist genauso alt." },
          why: { tr: "Acil müdahale zorunludur ama kaynağı değiştirmez. Derenin dibine çöken petrol, temizlikten sonra da yıllarca toprağa sızar.", en: "Emergency response is a must, but it does not change the source. Oil that sinks to the stream bed keeps seeping into the soil for years after the clean-up.", de: "Der Notfalleinsatz ist Pflicht, ändert aber nichts an der Quelle. Öl, das sich im Bachbett absetzt, sickert noch Jahre nach der Reinigung in den Boden." }
        }
      },
      {
        text: { tr: "Sızıntıyı Küçük Göster", en: "Play Down the Leak", de: "Das Leck kleinreden" },
        effects: { budget: +30, happiness: -15, cleanliness: -15 },
        outcome: {
          what: { tr: "Temizlik için ayrılan para kasada kaldı, açıklama 'kontrol altında' dedi. Çiftçiler sulama suyunda yağ tabakası gördü.", en: "The money set aside for the clean-up stayed in the treasury and the statement said 'under control'. Farmers saw a film of oil on their irrigation water.", de: "Das Geld für die Reinigung blieb in der Kasse, die Erklärung lautete 'unter Kontrolle'. Die Bauern sahen einen Ölfilm auf ihrem Bewässerungswasser." },
          why: { tr: "Petrolü sulama suyundan toprağa taşıyan, sızıntının ne kadar büyük olduğu değil, ne kadar süre görmezden gelindiğidir.", en: "What carries oil from the water into the fields is not how big the leak was but how long it was ignored.", de: "Was das Öl vom Wasser auf die Felder trägt, ist nicht die Größe des Lecks, sondern wie lange es ignoriert wurde." }
        }
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // Türkiye, third wave: the thinnest region and season bags first.
  // ---------------------------------------------------------------------------
  {
    id: 'marmara-dilovasi-air',
    regionId: 'marmara',
    seasons: [2, 3],
    title: { tr: "Dilovası'nda Nefes Darlığı", en: "Breathless in Dilovası", de: "Atemnot in Dilovası" },
    description: { tr: "Kocaeli Dilovası'nda fabrikalar evlerin dibinde. Hava durgunlaşınca kirli hava ilçenin üstünde kalıyor; mahalleli kokudan ve nefes darlığından şikâyetçi.", en: "In Dilovası, Kocaeli, the factories stand right next to the houses. When the air goes still, the dirty air stays over the district, and people complain of the smell and of being short of breath.", de: "In Dilovası bei Kocaeli stehen die Fabriken direkt neben den Häusern. Steht die Luft, bleibt der Schmutz über dem Ort liegen, und die Anwohner klagen über Gestank und Atemnot." },
    location: { provinces: ['Kocaeli'] },
    tags: { pollution: ['air'] },
    sources: [
      { label: "Turkish Journal of Medical Sciences: Dilovası'nda 2004 ölümlerinin incelenmesi", url: 'https://journals.tubitak.gov.tr/medical/vol41/iss3/1/', status: 'partly-verified' },
      { label: "CNN Türk: Dilovası'ndaki hava kirliliği vatandaşı sağlığından ediyor", url: 'https://www.cnnturk.com/turkiye/dilovasindaki-hava-kirliligi-vatandasi-sagligindan-ediyor-1463468', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Bacalara Sürekli Ölçüm, Aşımda Üretim Kısıtı", en: "Stack Monitoring, Cut Output on Breaches", de: "Schornsteine messen, bei Überschreitung drosseln" },
        effects: { budget: -60, happiness: -5, cleanliness: +15 },
        outcome: {
          what: { tr: "Bacaların verisi anlık yayımlandı. Sisli günlerde üç fabrika üretimi kıstı; sanayi odası ihracat kaybından şikâyet etti.", en: "Stack data went public in real time. On foggy days three factories cut output, and the chamber of industry complained about lost exports.", de: "Die Schornsteindaten wurden live veröffentlicht. An Nebeltagen drosselten drei Fabriken die Produktion, die Industriekammer klagte über Exportverluste." },
          why: { tr: "Sanayinin iç içe olduğu yerde kirlilik en çok sis ve rüzgârsız havada birikir. O günlerde üretimi kısmak, yılın geri kalanına dokunmadan en yüksek dozu keser.", en: "Where industry and homes are mixed, pollution piles up most in fog and still air. Cutting output on those days removes the highest doses without touching the rest of the year.", de: "Wo Industrie und Wohnungen dicht beieinander liegen, staut sich die Verschmutzung vor allem bei Nebel und Windstille. An diesen Tagen zu drosseln kappt die höchsten Belastungen, ohne den Rest des Jahres anzutasten." }
        }
      },
      {
        text: { tr: "Okul ve Evlerin Etrafına Tampon Bölge", en: "Buffer Zone Around Schools and Homes", de: "Pufferzone um Schulen und Häuser" },
        effects: { budget: -110, happiness: +8, cleanliness: +6 },
        outcome: {
          what: { tr: "En yakın iki okul taşındı, fabrika ile mahalle arasına ağaç kuşağı dikildi. Bacalar aynı çalıştı; ağaç kuşağı tozun bir kısmını tuttu, çocuklar da kirlilikten uzaklaştı.", en: "The two nearest schools moved, and a belt of trees went in between factories and houses. The stacks ran as before; the trees caught part of the dust, and the children are further from the rest.", de: "Die zwei nächsten Schulen zogen um, zwischen Fabriken und Häusern wurde ein Baumgürtel gepflanzt. Die Schornsteine liefen wie zuvor; die Bäume hielten einen Teil des Staubs zurück, und die Kinder sind weiter weg vom Rest." },
          why: { tr: "Mesafe dozu azaltır, kaynağı değil. Planlamadaki hata, yani konutla ağır sanayinin yan yana izin alması, kirliliği her gün evin kapısına getirir.", en: "Distance lowers the dose, not the source. The planning mistake, permits for housing right beside heavy industry, brings the pollution to the front door every day.", de: "Abstand senkt die Dosis, nicht die Quelle. Der Planungsfehler, Wohnen direkt neben Schwerindustrie zu genehmigen, trägt die Verschmutzung täglich vor die Haustür." }
        }
      },
      {
        text: { tr: "Sanayi Bölgesinin Rekabetini Bozma", en: "Don't Hurt the Industrial Zone", de: "Dem Industriegebiet nicht schaden" },
        effects: { budget: +40, happiness: -10, cleanliness: -12 },
        outcome: {
          what: { tr: "Üretim kesintisiz sürdü. Kış boyunca ilçe hastanesinde solunum yolu başvuruları arttı.", en: "Production went on without a break. All winter, respiratory visits at the district hospital went up.", de: "Die Produktion lief ohne Unterbrechung. Den ganzen Winter über stiegen im Bezirkskrankenhaus die Atemwegsfälle." },
          why: { tr: "Kirliliğin bedeli fabrikanın defterinde değil, mahallenin sağlığında birikir. Kocaeli Üniversitesi'nin Dilovası çalışmasında 2004'teki ölümlerin üçte biri kanserdendi.", en: "The cost of pollution builds up not in the factory's books but in the neighbourhood's health. In Kocaeli University's Dilovası study, a third of the deaths in 2004 were from cancer.", de: "Die Kosten der Verschmutzung landen nicht in den Büchern der Fabrik, sondern in der Gesundheit des Viertels. In einer Studie der Universität Kocaeli ging ein Drittel der Todesfälle von 2004 auf Krebs zurück." }
        }
      }
    ]
  },
  {
    id: 'marmara-northern-forest-quarries',
    regionId: 'marmara',
    title: { tr: "Kuzey Ormanları'nda Taş Ocakları", en: "Quarries in the Northern Forests", de: "Steinbrüche in den Nordwäldern" },
    description: { tr: "İstanbul'un inşaatlarına taş ve kum Kuzey Ormanları'ndaki ocaklardan geliyor. Yeni bir ocak için ruhsat istendi; dernekler şehrin içme suyu havzalarının ve serinliğinin bu ormana bağlı olduğunu söylüyor.", en: "Stone and sand for İstanbul's building sites come from quarries in the Northern Forests. A new quarry licence has been requested; local groups say the city's water catchments and its cool air depend on that forest.", de: "Stein und Sand für İstanbuls Baustellen kommen aus Steinbrüchen in den Nordwäldern. Für einen neuen Steinbruch wurde eine Lizenz beantragt; Initiativen sagen, die Trinkwassergebiete und die Kühle der Stadt hängen an diesem Wald." },
    location: { provinces: ['İstanbul'] },
    tags: { pollution: ['landuse', 'biodiversity'] },
    sources: [
      { label: "Bianet: Kuzey Ormanları tehdit ve tahrip raporu", url: 'https://bianet.org/haber/bolgede-30-dan-fazla-tehdit-ve-tahrip-unsuru-var-250636', status: 'partly-verified' },
      { label: "Bianet: 3. Havalimanı ÇED'inde 2,5 milyon dediler, 13 milyon ağaç kestiler", url: 'https://bianet.org/haber/3-havalimani-ced-inde-2-5-milyon-dediler-13-milyon-agac-kestiler-209628', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Yeni Ruhsat Yok, Eski Ocakları Rehabilite Et", en: "No New Licences, Restore Old Quarries", de: "Keine neuen Lizenzen, alte Brüche renaturieren" },
        effects: { budget: -50, happiness: -6, cleanliness: +15 },
        outcome: {
          what: { tr: "Ruhsat verilmedi, kapanan iki ocağa toprak serilip fidan dikildi. Müteahhitler taşın pahalandığından yakındı.", en: "The licence was refused, and two closed quarries were covered with soil and planted. Contractors grumbled that stone got more expensive.", de: "Die Lizenz wurde verweigert, zwei stillgelegte Brüche mit Erde bedeckt und bepflanzt. Bauunternehmer klagten über teureren Stein." },
          why: { tr: "Bir ocak açıldığı yerde ormanı kalıcı olarak böler; yolu, tozu ve patlatmasıyla etkisi sınırından geniştir. Orman parçalandıkça şehri serinletme gücü azalır.", en: "A quarry splits the forest for good where it opens; with its roads, dust and blasting its reach goes beyond its border. The more the forest is broken up, the less it cools the city.", de: "Ein Steinbruch zerschneidet den Wald dauerhaft; mit Straßen, Staub und Sprengungen reicht er weit über seine Grenze hinaus. Je zerstückelter der Wald, desto weniger kühlt er die Stadt." }
        }
      },
      {
        text: { tr: "Moloz Geri Kazanımını Zorunlu Kıl", en: "Make Builders Use Recycled Rubble", de: "Recycelten Schutt vorschreiben" },
        effects: { budget: -30, happiness: +3, cleanliness: +8 },
        outcome: {
          what: { tr: "Kamu ihalelerinde dolgunun bir kısmı kırılmış molozdan sağlanmaya başladı. Taş talebi biraz düştü, yeni ocak tartışması sürdü.", en: "Public tenders began taking part of their fill from crushed rubble. Demand for stone fell a little, and the argument over the new quarry went on.", de: "Öffentliche Ausschreibungen bezogen einen Teil der Füllung aus gebrochenem Schutt. Die Nachfrage nach Stein sank etwas, der Streit um den neuen Bruch ging weiter." },
          why: { tr: "Şehrin yıktığı bina, yeni binanın taşı olabilir. Talebi kısmak ocak baskısını azaltır ama bugün istenen ruhsatı kendiliğinden ortadan kaldırmaz.", en: "The buildings a city tears down can become the stone for its new ones. Cutting demand eases the pressure on quarries but does not make today's licence request go away.", de: "Die Gebäude, die eine Stadt abreißt, können der Stein für ihre neuen sein. Weniger Nachfrage mindert den Druck auf die Brüche, erledigt aber nicht den heutigen Antrag." }
        }
      },
      {
        text: { tr: "İnşaat Durmasın, Ruhsatı Ver", en: "Keep Building, Grant the Licence", de: "Weiterbauen, Lizenz erteilen" },
        effects: { budget: +70, happiness: +3, cleanliness: -15 },
        outcome: {
          what: { tr: "Ocak açıldı, taş fiyatı düştü. Çevre köylerde patlatmalardan çatlayan duvarların fotoğrafları paylaşıldı.", en: "The quarry opened and stone prices fell. Photos of walls cracked by blasting were shared from the nearby villages.", de: "Der Steinbruch öffnete, die Steinpreise fielen. Aus den Nachbardörfern wurden Fotos von durch Sprengungen gerissenen Mauern geteilt." },
          why: { tr: "Kuzey Ormanları'ndaki kayıpların büyük kısmı tek tek küçük görünen ruhsatlardan gelir. Her biri ayrı değerlendirildiğinde toplam kayıp kimsenin masasına gelmez.", en: "Much of the loss in the Northern Forests comes from licences that each look small. Assessed one by one, the total never lands on anyone's desk.", de: "Ein Großteil der Verluste in den Nordwäldern stammt aus Lizenzen, die einzeln klein wirken. Einzeln geprüft, landet die Gesamtsumme auf niemandes Tisch." }
        }
      }
    ]
  },
  {
    id: 'marmara-kazdaglari-gold',
    regionId: 'marmara',
    title: { tr: "Kaz Dağları'nda Altın Madeni", en: "Gold Mine in the Kaz Mountains", de: "Goldmine im Kaz-Gebirge" },
    description: { tr: "Çanakkale'de bir altın madeni için, uydu görüntülerine dayanan sayıma göre, izin verilenin dört katı ağaç kesildi; şirket bunu reddediyor. Maden, şehrin içme suyunu veren Atikhisar Barajı'nın havzasına yakın.", en: "A count from satellite images says four times more trees were cut for a gold mine in Çanakkale than the permit allowed; the company denies it. The mine is close to the basin of the Atikhisar Dam, the city's drinking water.", de: "Laut einer Zählung auf Satellitenbildern wurden für eine Goldmine in Çanakkale viermal so viele Bäume gefällt wie genehmigt; die Firma bestreitet das. Die Mine liegt nahe am Einzugsgebiet des Atikhisar-Damms, der die Stadt mit Trinkwasser versorgt." },
    location: { provinces: ['Çanakkale'] },
    tags: { pollution: ['landuse', 'water', 'biodiversity'] },
    sources: [
      { label: "Diken: Kirazlı'da izin 45 bin, kesilen 195 bin ağaç", url: 'https://www.diken.com.tr/?p=706358', status: 'partly-verified' },
      { label: "Greenpeace Türkiye: Kaz Dağları'nın üstü altından değerlidir", url: 'https://www.greenpeace.org/turkey/blog/kaz-daglarinin-ustu-altindan-degerlidir/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Ruhsatı İptal Et, Sahayı Ağaçlandır", en: "Revoke the Licence, Replant the Site", de: "Lizenz entziehen, Fläche aufforsten" },
        effects: { budget: -80, happiness: -5, cleanliness: +12 },
        outcome: {
          what: { tr: "Ruhsat iptal edildi, şirket uluslararası tahkime gitti; madende çalışan köylüler işsiz kaldı. Açılan alana fidan dikildi; ormanın eski haline dönmesi on yıllar alacak.", en: "The licence was revoked and the company went to international arbitration; villagers working at the mine lost their jobs. Saplings went into the cleared area; the forest will take decades to come back.", de: "Die Lizenz wurde entzogen, die Firma zog vor ein internationales Schiedsgericht; Dorfbewohner, die in der Mine arbeiteten, verloren ihre Stelle. Auf der Rodung wurden Setzlinge gepflanzt; der Wald braucht Jahrzehnte." },
          why: { tr: "Kesilen orman on yıllarda geri gelir. Bir içme suyu havzasının yakınında siyanürlü altın üretimi, kazası telafisi en zor işlerden biridir.", en: "A felled forest takes decades to return. Cyanide gold mining near a drinking water catchment is among the hardest activities to undo after an accident.", de: "Ein gefällter Wald braucht Jahrzehnte, um zurückzukehren. Goldabbau mit Zyanid nahe einem Trinkwassergebiet gehört zu den Tätigkeiten, deren Unfälle am schwersten rückgängig zu machen sind." }
        }
      },
      {
        text: { tr: "Ceza Kes, Su İzlemesiyle Devam Ettir", en: "Fine It, Continue with Water Monitoring", de: "Strafe zahlen, mit Wasserüberwachung weiter" },
        dirty: false, // allowed only under strict terms
        effects: { budget: +40, happiness: -12, cleanliness: -5 },
        outcome: {
          what: { tr: "Şirket cezayı ödedi, baraja izleme istasyonu kondu. Çanakkale'de 'su ve vicdan nöbeti' büyüdü.", en: "The company paid the fine and a monitoring station went onto the dam. In Çanakkale the 'water and conscience vigil' grew.", de: "Die Firma zahlte die Strafe, am Damm wurde eine Messstation errichtet. In Çanakkale wuchs die 'Wache für Wasser und Gewissen'." },
          why: { tr: "Kesilen ağacın cezası ödenir, ağaç geri gelmez. İzleme ancak kirlilik başladıktan sonra haber verir.", en: "A fine pays for the felled trees but does not bring them back. Monitoring only reports pollution once it has begun.", de: "Eine Strafe bezahlt die gefällten Bäume, bringt sie aber nicht zurück. Überwachung meldet Verschmutzung erst, wenn sie begonnen hat." }
        }
      },
      {
        text: { tr: "Bağımsız Bilirkişi Raporunu Bekle", en: "Wait for an Independent Expert Report", de: "Unabhängiges Gutachten abwarten" },
        effects: { budget: -20, happiness: +2, cleanliness: +5 },
        outcome: {
          what: { tr: "Çalışmalar rapor gelene kadar durdu. Rapor aylar sürdü; taraflar sonucu kendi lehine okudu.", en: "Work stopped until the report came. It took months, and each side read the result in its own favour.", de: "Die Arbeiten ruhten bis zum Gutachten. Es dauerte Monate, und jede Seite las das Ergebnis zu ihren Gunsten." },
          why: { tr: "Durdurmak geri dönüşü olmayan adımı erteler. Ama bekleme süresince kararın sahibi yoktur ve tartışma sokakta büyür.", en: "Pausing postpones the irreversible step. But while it waits, nobody owns the decision, and the argument grows in the street.", de: "Anhalten verschiebt den unumkehrbaren Schritt. Doch solange gewartet wird, gehört die Entscheidung niemandem, und der Streit wächst auf der Straße." }
        }
      }
    ]
  },
  {
    id: 'aegean-gediz-pollution',
    regionId: 'aegean',
    title: { tr: "Gediz Kapkara Akıyor", en: "The Gediz Runs Black", de: "Der Gediz fließt schwarz" },
    description: { tr: "Manisa'dan İzmir Körfezi'ne akan Gediz Nehri'nde kirlilik en kötü sınıfa ulaştı. Sanayi atığı ve arıtılmamış şehir suyu nehre karışıyor; çiftçiler bu suyla tarla suluyor.", en: "Pollution in the Gediz, which flows from Manisa into the Gulf of İzmir, has reached the worst class. Industrial waste and untreated town sewage flow into it, and farmers irrigate their fields with this water.", de: "Die Verschmutzung des Gediz, der von Manisa in den Golf von İzmir fließt, hat die schlechteste Klasse erreicht. Industrieabwasser und ungeklärtes Abwasser der Städte fließen hinein, und Bauern bewässern damit ihre Felder." },
    location: { provinces: ['Manisa', 'İzmir'] },
    tags: { pollution: ['water', 'soil'] },
    sources: [
      { label: "DHA: Gediz Nehri'ndeki kirlilik 4'üncü dereceye ulaştı", url: 'https://www.dha.com.tr/foto-galeri/gediz-nehrindeki-kirlilik-4uncu-dereceye-ulasti-2305829', status: 'partly-verified' },
      { label: "Evrensel: Gediz Nehri alarm veriyor (2026)", url: 'https://www.evrensel.net/haber/5978084/gediz-nehri-alarm-veriyor-kirlilik-artik-yasami-tehdit-ediyor', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Arıtmasız OSB'lere Süre Ver, Sonra Mühürle", en: "Give Zones Without Treatment a Deadline, Then Seal", de: "Frist für Gebiete ohne Klärung, dann versiegeln" },
        effects: { budget: -40, happiness: -8, cleanliness: +16 },
        outcome: {
          what: { tr: "Altı ay süre verildi. Bir OSB arıtmasını bitirdi, diğerinde iki fabrika mühürlendi ve işçiler sokağa döküldü.", en: "Six months were given. One zone finished its plant; at the other two factories were sealed and the workers took to the streets.", de: "Es gab sechs Monate Frist. Ein Gebiet stellte seine Kläranlage fertig, im anderen wurden zwei Fabriken versiegelt, und die Arbeiter gingen auf die Straße." },
          why: { tr: "Arıtmasız sanayiye izin vermek, arıtma masrafını nehrin aşağısındaki herkese yüklemektir. Süre tanımak işletmeye hazırlanma şansı verir; sonunda yaptırım yoksa süre sonsuza uzar.", en: "Letting industry run without treatment hands the cost of treatment to everyone downstream. A deadline gives firms a chance to prepare; without an enforced end, it stretches forever.", de: "Industrie ohne Klärung zuzulassen, schiebt die Reinigungskosten allen flussabwärts zu. Eine Frist gibt Betrieben Zeit; ohne Konsequenz am Ende dehnt sie sich endlos." }
        }
      },
      {
        text: { tr: "Kirli Suyla Sulamayı Yasakla, Çiftçiye Su Getir", en: "Ban Irrigation with River Water, Bring Farmers Water", de: "Bewässerung mit Flusswasser verbieten, Wasser liefern" },
        effects: { budget: -90, happiness: +6, cleanliness: +5 },
        outcome: {
          what: { tr: "Nehirden doğrudan sulama yasaklandı, kanallara temiz su verildi. Nehrin kendisi aynı renkte akmaya devam etti.", en: "Direct irrigation from the river was banned and clean water went into the canals. The river itself kept the same colour.", de: "Direkte Bewässerung aus dem Fluss wurde verboten, die Kanäle bekamen sauberes Wasser. Der Fluss selbst behielt seine Farbe." },
          why: { tr: "Kirli suyun tarlaya ve gıdaya geçmesini durdurmak acil bir sağlık önlemidir. Ama nehri temizlemez; masrafı kirletenden değil, kamudan çıkar.", en: "Stopping polluted water from reaching fields and food is an urgent health step. But it does not clean the river, and the cost comes from the public, not the polluter.", de: "Zu verhindern, dass verschmutztes Wasser auf Felder und in Lebensmittel gelangt, ist ein dringender Gesundheitsschritt. Doch der Fluss wird nicht sauber, und die Kosten trägt die Allgemeinheit statt des Verursachers." }
        }
      },
      {
        text: { tr: "İşçiyi Kapıya Koyamayız", en: "We Can't Put Workers Out on the Street", de: "Wir setzen keine Arbeiter vor die Tür" },
        effects: { budget: +40, happiness: 0, cleanliness: -15 },
        outcome: {
          what: { tr: "Fabrikalar çalışmaya devam etti. Bir süre sonra körfezde balık ölümleri görüldü.", en: "The factories kept running. Some time later, fish died in the gulf.", de: "Die Fabriken liefen weiter. Einige Zeit später starben Fische im Golf." },
          why: { tr: "Bir nehrin kirliliği ağzında biter: Gediz'in taşıdığı yük İzmir Körfezi'ne ulaşır ve körfezdeki her yatırımı da etkiler.", en: "A river's pollution ends at its mouth: what the Gediz carries reaches the Gulf of İzmir and affects every investment made there too.", de: "Die Verschmutzung eines Flusses endet an seiner Mündung: Was der Gediz mitführt, erreicht den Golf von İzmir und trifft auch jede Investition dort." }
        }
      }
    ]
  },
  {
    id: 'aegean-pamukkale-flow',
    regionId: 'aegean',
    seasons: [3, 0],
    title: { tr: "Pamukkale'nin Suyu Azalıyor", en: "Pamukkale's Water Is Running Low", de: "Pamukkale geht das Wasser aus" },
    description: { tr: "Pamukkale travertenlerini besleyen termal suyun debisi 30 yılda üçte bir düzeyine indi. Oteller, jeotermal kuyular ve tarla sulaması aynı yeraltı suyunu kullanıyor; bazı havuzlar kurudu ve yosun tuttu.", en: "The thermal water feeding Pamukkale's travertines has dropped to a third of its flow in 30 years. Hotels, geothermal wells and farm irrigation all draw on the same groundwater, and some pools have dried out and grown algae.", de: "Das Thermalwasser, das die Sinterterrassen von Pamukkale speist, ist in 30 Jahren auf ein Drittel gesunken. Hotels, Geothermiebohrungen und Feldbewässerung zehren vom selben Grundwasser, manche Becken sind ausgetrocknet und veralgt." },
    location: { provinces: ['Denizli'] },
    tags: { pollution: ['heritage', 'groundwater'] },
    sources: [
      { label: "NTV: Beyaz Cennet'te su debisi 30 yılda 3'te 2 azaldı", url: 'https://www.ntv.com.tr/turkiye/galeri-unesco-dunya-miras-listesinde-beyaz-cennette-su-debisi-30-yilda-3te-2-azaldi,310T7Mm-yUKxY5WsaqfeKA', status: 'partly-verified' },
      { label: "IUCN Dünya Mirası Görünümü: Hierapolis-Pamukkale", url: 'https://worldheritageoutlook.iucn.org/node/1111', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kaçak Sondajları Kapat, Termal Çekimi Ölç", en: "Seal Illegal Wells, Meter Thermal Use", de: "Illegale Bohrungen schließen, Thermalwasser messen" },
        effects: { budget: -40, happiness: -8, cleanliness: +15 },
        outcome: {
          what: { tr: "Karahayıt'ta kaçak sondajlar mühürlendi, otellere sayaç takıldı. Otelciler kışın ısınma maliyetinin arttığını söyledi.", en: "Illegal wells in Karahayıt were sealed and meters fitted at the hotels. Hoteliers said their winter heating costs went up.", de: "Illegale Bohrungen in Karahayıt wurden versiegelt, Hotels bekamen Zähler. Die Hoteliers sagten, ihre Heizkosten im Winter seien gestiegen." },
          why: { tr: "Travertenin beyazlığını üzerinden akan su yapar. Aynı rezervuardan çekilen her litre, terasa ulaşmayan bir litredir.", en: "It is the water flowing over them that keeps the travertines white. Every litre drawn from the same reservoir is a litre that never reaches the terraces.", de: "Es ist das darüber fließende Wasser, das die Terrassen weiß hält. Jeder Liter, der demselben Reservoir entnommen wird, erreicht die Terrassen nicht." }
        }
      },
      {
        text: { tr: "Ziyaretçi Sayısını ve Yürüyüş Yolunu Sınırla", en: "Limit Visitors and Walking Routes", de: "Besucher und Wege begrenzen" },
        effects: { budget: -30, happiness: -4, cleanliness: +6 },
        outcome: {
          what: { tr: "Günlük kota ve yalınayak yürüme alanı daraltıldı. Traverten yüzeyi korundu, su sorunu yerinde kaldı.", en: "A daily quota came in and the barefoot walking area was narrowed. The travertine surface was protected; the water problem stayed.", de: "Eine Tagesquote kam, der Barfußbereich wurde verkleinert. Die Sinteroberfläche wurde geschützt, das Wasserproblem blieb." },
          why: { tr: "Ayak izi travertene zarar verir ama asıl tehdit suyun azalmasıdır. Görünür adım, görünmeyen sebebi çözmez.", en: "Footsteps do damage the travertine, but the main threat is the shrinking water. A visible step does not fix the invisible cause.", de: "Schritte schaden dem Sinter, doch die Hauptgefahr ist das schwindende Wasser. Ein sichtbarer Schritt behebt die unsichtbare Ursache nicht." }
        }
      },
      {
        text: { tr: "Kalan Suyu Ana Teraslara Topla", en: "Channel the Remaining Water to the Main Terraces", de: "Restwasser auf die Hauptterrassen leiten" },
        effects: { budget: +10, happiness: +6, cleanliness: -10 },
        outcome: {
          what: { tr: "Fotoğraf çekilen ana teraslar beyaz kaldı. Kenardaki teraslar kurudu, griye döndü ve üzerinde bitki çıktı.", en: "The main terraces where people take photos stayed white. The outer terraces dried, turned grey and began to grow plants.", de: "Die Hauptterrassen, an denen fotografiert wird, blieben weiß. Die Randterrassen trockneten aus, wurden grau und begannen zu bewachsen." },
          why: { tr: "Suyu en görünür yere vermek turizm sezonunu kurtarır ama alanın geri kalanını kaybettirir. UNESCO mirası parçalarıyla değil bütünüyle korunur.", en: "Sending the water to the most visible spot saves the tourist season but loses the rest of the site. A World Heritage site is protected as a whole, not in pieces.", de: "Das Wasser an die sichtbarste Stelle zu leiten rettet die Saison, kostet aber den Rest der Stätte. Ein Welterbe wird als Ganzes geschützt, nicht in Stücken." }
        }
      }
    ]
  },
  {
    id: 'aegean-bodrum-water',
    regionId: 'aegean',
    seasons: [1],
    title: { tr: "Bodrum'a Tankerle Su", en: "Water by Tanker to Bodrum", de: "Wasser per Tankwagen nach Bodrum" },
    description: { tr: "Bodrum'un nüfusu yazın birkaç katına çıkıyor. Mumcular Barajı'nın suyu bitti ve baraj devre dışı kaldı; şehre tankerle su taşınıyor, otellerin havuzları da aynı suyu bekliyor.", en: "Bodrum's population grows several times over in summer. Mumcular Dam has run dry and been taken out of service; water is trucked into town, and the hotels' pools are waiting for the same water.", de: "Bodrums Bevölkerung wächst im Sommer auf ein Mehrfaches. Der Mumcular-Damm ist leer und außer Betrieb, Wasser kommt per Tankwagen, und die Pools der Hotels warten auf dasselbe Wasser." },
    location: { provinces: ['Muğla'] },
    tags: { pollution: ['water', 'landuse'] },
    sources: [
      { label: "Cumhuriyet: kuraklık alarmı, suyu biten Mumcular Barajı kapatıldı", url: 'https://www.cumhuriyet.com.tr/turkiye/kuraklik-alarmi-suyu-biten-mumcular-baraji-kapatildi-2126890', status: 'partly-verified' },
      { label: "DergiPark: Bodrum Yarımadası'nda su sorunu", url: 'https://dergipark.org.tr/en/download/article-file/320347', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Yeni İnşaat İznini Suya Bağla", en: "Tie New Building Permits to Water", de: "Baugenehmigungen an Wasser knüpfen" },
        effects: { budget: -20, happiness: -10, cleanliness: +15 },
        outcome: {
          what: { tr: "Suyu gösterilemeyen projelere izin verilmedi. İnşaat sektörü ve arsa sahipleri tepki gösterdi.", en: "Projects that could not show a water source were refused. Builders and landowners protested.", de: "Projekte ohne nachgewiesene Wasserquelle wurden abgelehnt. Bauwirtschaft und Grundbesitzer protestierten." },
          why: { tr: "Bir yarımadanın taşıyabileceği nüfus suyuyla sınırlıdır. Her yeni villa, yazın aynı barajdan su isteyen bir musluk daha demektir.", en: "How many people a peninsula can carry is limited by its water. Every new villa is one more tap asking the same dam for water in summer.", de: "Wie viele Menschen eine Halbinsel tragen kann, begrenzt ihr Wasser. Jede neue Villa ist ein weiterer Hahn, der im Sommer am selben Damm hängt." }
        }
      },
      {
        text: { tr: "Kayıp-Kaçağı Azalt, Gri Suyu Yeniden Kullan", en: "Fix Leaks and Reuse Grey Water", de: "Lecks beheben, Grauwasser nutzen" },
        effects: { budget: -80, happiness: +4, cleanliness: +10 },
        outcome: {
          what: { tr: "Patlayan isale hatları yenilendi, büyük otellere gri su sistemi zorunlu oldu. Açık kapandı ama yaz zirvesi hâlâ zorlu.", en: "Bursting mains were renewed and large hotels had to install grey-water systems. The gap narrowed, but the summer peak is still hard.", de: "Geplatzte Leitungen wurden erneuert, große Hotels mussten Grauwassersysteme einbauen. Die Lücke wurde kleiner, die Sommerspitze bleibt schwierig." },
          why: { tr: "Bodrum'da su açığı kuraklık kadar kayıp-kaçaktan ve yaz talebinden gelir. Havuz ve bahçe için içme suyu kullanmak, kıt suyu en kolay işe harcamaktır.", en: "Bodrum's water gap comes from leaks and summer demand as much as from drought. Using drinking water for pools and gardens spends scarce water on the easiest job.", de: "Bodrums Wasserlücke entsteht ebenso aus Lecks und Sommernachfrage wie aus Dürre. Trinkwasser für Pools und Gärten verschwendet knappes Wasser an die einfachste Aufgabe." }
        }
      },
      {
        text: { tr: "Sezonu Kurtar, Tanker Ağını Büyüt", en: "Save the Season, Expand the Tanker Fleet", de: "Saison retten, mehr Tankwagen" },
        effects: { budget: -50, happiness: +10, cleanliness: -12 },
        outcome: {
          what: { tr: "Tankerler gece gündüz çalıştı, turistler susuz kalmadı. Kuyulardan çekilen su yarımadanın akiferini tuzlandırmaya başladı.", en: "Tankers ran day and night and the tourists never went without. The wells the water came from began to turn the peninsula's aquifer salty.", de: "Die Tankwagen fuhren Tag und Nacht, kein Tourist blieb ohne Wasser. Die Brunnen, aus denen es kam, versalzten den Grundwasserleiter der Halbinsel." },
          why: { tr: "Tanker suyu bir yerden alınır; çoğu zaman kıyıdaki kuyudan. Sezonu kurtaran çözüm, bir sonraki sezonun suyunu bugünden harcar.", en: "Tanker water comes from somewhere, often a coastal well. The fix that saves the season spends next season's water today.", de: "Tankwasser kommt irgendwoher, oft aus einem Küstenbrunnen. Die Lösung, die die Saison rettet, verbraucht heute schon das Wasser der nächsten." }
        }
      }
    ]
  },
  {
    id: 'mediterranean-akkuyu-cooling',
    regionId: 'mediterranean',
    title: { tr: "Akkuyu'nun Sıcak Suyu", en: "Akkuyu's Warm Water", de: "Das warme Wasser von Akkuyu" },
    description: { tr: "Mersin'deki Akkuyu nükleer santrali soğutma için denizden su çekip ısıtarak geri verecek: yalnız ilk ünite için saatte yaklaşık 260 bin metreküp. ÇED artışın bir kilometrede söneceğini söylüyor; Mersin Üniversitesi'nden biyologlar kaplumbağalar ve fok için itiraz ediyor.", en: "The Akkuyu nuclear plant in Mersin will draw seawater for cooling and return it warmer: about 260,000 cubic metres an hour for the first unit alone. The impact assessment says the rise fades within a kilometre; biologists at Mersin University object on behalf of turtles and monk seals.", de: "Das Kernkraftwerk Akkuyu in Mersin wird Meerwasser zur Kühlung entnehmen und erwärmt zurückgeben: allein für den ersten Block rund 260.000 Kubikmeter pro Stunde. Die Umweltprüfung sagt, der Anstieg klinge nach einem Kilometer ab; Biologen der Universität Mersin widersprechen wegen Schildkröten und Mönchsrobben." },
    location: { provinces: ['Mersin'] },
    tags: { pollution: ['marine', 'energy', 'biodiversity'] },
    sources: [
      { label: "NTV: Akkuyu'da birinci üniteyi soğutacak pompalama istasyonu (2025)", url: 'https://www.ntv.com.tr/turkiye/akkuyu-ngsde-yeni-asama-birinci-uniteyi-sogutacak-pompalama-istasyonu-devreye-aliniyor,KFzsi-KCr0-Nsm3rrFRiGg', status: 'partly-verified' },
      { label: "Bianet: yeni ÇED'e eklenen rapora göre santral Akdeniz fokunu besleyecekmiş", url: 'https://bianet.org/haber/nukleer-santral-akdeniz-fokunu-besleyecekmis-156166', status: 'partly-verified' },
      { label: "Bianet: TEMA, Akkuyu acil koruyucu eylem planında eksikler var", url: 'https://bianet.org/haber/tema-akkuyu-acil-koruyucu-eylem-planinda-eksikler-var-176639', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Bağımsız Deniz İzleme ve Açık Veri", en: "Independent Sea Monitoring and Open Data", de: "Unabhängige Meeresüberwachung und offene Daten" },
        effects: { budget: -50, happiness: +6, cleanliness: +10 },
        outcome: {
          what: { tr: "Üniversite ve deniz istasyonları deşarj noktasının çevresini ölçüp her ay yayımlamaya başladı. Şirket verinin paylaşılmasından memnun değildi.", en: "The university and marine stations began measuring around the outfall and publishing every month. The company was not pleased about the data being shared.", de: "Universität und Meeresstationen begannen, rund um den Auslass zu messen und monatlich zu veröffentlichen. Die Firma war über die offenen Daten nicht erfreut." },
          why: { tr: "Model bir tahmindir; deniz ısınırken tahminin sınırı da değişir. Bağımsız ölçüm, ÇED'in söylediğiyle denizde olanı karşılaştırmanın tek yoludur.", en: "A model is a forecast, and as the sea warms, its limits shift. Independent measurement is the only way to compare what the assessment said with what happens in the sea.", de: "Ein Modell ist eine Vorhersage, und während sich das Meer erwärmt, verschieben sich ihre Grenzen. Unabhängige Messung ist der einzige Weg, die Prüfung mit dem Meer zu vergleichen." }
        }
      },
      {
        text: { tr: "Deşarj Sıcaklık Sınırını Sıkılaştır", en: "Tighten the Discharge Temperature Limit", de: "Einleittemperatur strenger begrenzen" },
        effects: { budget: -90, happiness: -6, cleanliness: +15 },
        outcome: {
          what: { tr: "Sıcak yaz günlerinde santralin gücü düşürüldü. Enerji bakanlığı üretim kaybından yakındı.", en: "On hot summer days the plant's output was turned down. The energy ministry complained about lost generation.", de: "An heißen Sommertagen wurde die Leistung gedrosselt. Das Energieministerium beklagte Produktionsverluste." },
          why: { tr: "Isınan Akdeniz'de birkaç derecelik ek ısı, zaten sınırda yaşayan canlılar için fark yaratır. Sınır, en sıcak günde de geçerli olmalıdır.", en: "In a warming Mediterranean, a few extra degrees matter to creatures already living at their limit. The cap has to hold on the hottest day too.", de: "Im sich erwärmenden Mittelmeer machen ein paar Grad mehr für Lebewesen am Limit einen Unterschied. Die Grenze muss auch am heißesten Tag gelten." }
        }
      },
      {
        text: { tr: "ÇED Onaylı, Konu Kapanmıştır", en: "The Assessment Is Approved, Case Closed", de: "Prüfung genehmigt, Thema erledigt" },
        effects: { budget: +30, happiness: -8, cleanliness: -8 },
        outcome: {
          what: { tr: "Santral planlandığı gibi çalıştı. Balıkçılar deşarj noktasının çevresinde türlerin değiştiğini fark etti ve ölçüm istedi.", en: "The plant ran as planned. Fishers noticed the species changing around the outfall and asked for measurements.", de: "Das Kraftwerk lief wie geplant. Fischer bemerkten, dass sich am Auslass die Arten veränderten, und verlangten Messungen." },
          why: { tr: "Onay bir kez verilir, deniz ise her yıl değişir. İzlenmeyen etki, kanıtlanamadığı için yok sayılır.", en: "Approval is given once; the sea changes every year. An effect nobody monitors is ignored because it cannot be proven.", de: "Die Genehmigung wird einmal erteilt, das Meer ändert sich jedes Jahr. Eine Wirkung, die niemand misst, wird ignoriert, weil sie unbeweisbar ist." }
        }
      }
    ]
  },
  {
    id: 'mediterranean-iskenderun-air',
    regionId: 'mediterranean',
    seasons: [2, 3],
    title: { tr: "İskenderun'da En Kirli Hava", en: "The Dirtiest Air Is in İskenderun", de: "Die schmutzigste Luft hat İskenderun" },
    description: { tr: "İskenderun merkezdeki istasyon Türkiye'nin en kirli havasını ölçtü: yılın 235 gününde PM10 sınırı aşıldı. Körfezde demir-çelik, kömürlü santraller ve çimento yan yana; yeni bir tesis için başvuru var.", en: "The station in central İskenderun recorded the dirtiest air in Türkiye: the PM10 limit was exceeded on 235 days of the year. Steelworks, coal plants and cement sit side by side on the gulf, and a new plant has applied.", de: "Die Messstation im Zentrum von İskenderun verzeichnete die schmutzigste Luft der Türkei: An 235 Tagen im Jahr lag PM10 über dem Grenzwert. Stahlwerke, Kohlekraftwerke und Zement liegen am Golf nebeneinander, ein neues Werk hat einen Antrag gestellt." },
    location: { provinces: ['Hatay'] },
    tags: { pollution: ['air', 'energy'] },
    sources: [
      { label: "Greenpeace Türkiye: 2023 yılının havası en kirli 20 bölgesi", url: 'https://www.greenpeace.org/turkey/basin-bultenleri/2023-yilinin-havasi-en-kirli-20-bolgesi-belli-oldu/', status: 'partly-verified' },
      { label: "Evrensel: Dörtyol'da sanayi projelerine karşı uyarı (2026)", url: 'https://www.evrensel.net/haber/5979224/dortyolda-sanayi-projelerine-karsi-uyari-korfez-daha-fazla-yuk-kaldiramaz', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Körfeze Toplam Kirlilik Tavanı Koy", en: "Set a Total Pollution Cap for the Gulf", de: "Gesamtobergrenze für den Golf" },
        effects: { budget: -40, happiness: -8, cleanliness: +16 },
        outcome: {
          what: { tr: "Yeni tesis ancak eskiler kirliliği azaltırsa girebilir hale geldi. Yatırımcılar başka körfezlere bakmaya başladı.", en: "A new plant can now come in only if the old ones cut their pollution. Investors started looking at other gulfs.", de: "Ein neues Werk darf jetzt nur kommen, wenn die alten ihre Emissionen senken. Investoren schauten sich in anderen Buchten um." },
          why: { tr: "Her tesis kendi sınırına uysa bile körfezin havası toplamı solur. Tek tek verilen izinler toplam yükü kimsenin sorumluluğuna bırakmaz.", en: "Even if each plant keeps its own limit, the gulf breathes the total. Permits granted one at a time leave the overall load as nobody's responsibility.", de: "Selbst wenn jedes Werk seinen Grenzwert einhält, atmet der Golf die Summe. Einzeln erteilte Genehmigungen machen die Gesamtlast zu niemandes Verantwortung." }
        }
      },
      {
        text: { tr: "Mevcut Bacalara Filtre Yatırımı", en: "Filter Upgrades for Existing Stacks", de: "Filter für bestehende Schornsteine" },
        effects: { budget: -100, happiness: +5, cleanliness: +10 },
        outcome: {
          what: { tr: "Eski santrallere toz filtresi ve kükürt arıtması takıldı. Hava iyileşti; yeni tesis başvurusu da onaylandı.", en: "Dust filters and desulphurisation were fitted to the old plants. The air improved, and the new plant's application was approved too.", de: "Die alten Kraftwerke bekamen Staubfilter und Entschwefelung. Die Luft wurde besser, und der Antrag des neuen Werks wurde ebenfalls genehmigt." },
          why: { tr: "Filtre kirliliğin bir kısmını tutar ama kapasite büyürse kazanç erir. Temizlenen hava, yeni bir bacaya yer açmamalıdır.", en: "Filters catch part of the pollution, but if capacity grows the gain melts away. Air that has been cleaned should not make room for a new stack.", de: "Filter fangen einen Teil ab, doch wächst die Kapazität, schmilzt der Gewinn. Gereinigte Luft sollte keinem neuen Schornstein Platz machen." }
        }
      },
      {
        text: { tr: "Sanayi Bölgenin Ekmeği", en: "Industry Is the Region's Bread", de: "Die Industrie ist das Brot der Region" },
        effects: { budget: +70, happiness: +2, cleanliness: -15 },
        outcome: {
          what: { tr: "Yeni tesis kuruldu, iş ilanları arttı. Kış ayında astım ilacı satışları eczanelerin dikkatini çekti.", en: "The new plant was built and job adverts went up. In winter, pharmacies noticed how many asthma inhalers they were selling.", de: "Das neue Werk wurde gebaut, die Stellenanzeigen nahmen zu. Im Winter fiel den Apotheken auf, wie viele Asthmasprays sie verkauften." },
          why: { tr: "İş getiren tesisin hava bedeli faturasız gelir; onu hastane kuyruğu öder.", en: "The air cost of a plant that brings jobs comes without an invoice; the hospital queue pays it.", de: "Die Luftkosten eines Werks, das Arbeit bringt, kommen ohne Rechnung; die Warteschlange im Krankenhaus bezahlt sie." }
        }
      }
    ]
  },
  {
    id: 'mediterranean-egirdir-lake',
    regionId: 'mediterranean',
    seasons: [1, 2],
    title: { tr: "Eğirdir Gölü İkiye Bölünüyor", en: "Lake Eğirdir Is Splitting in Two", de: "Der Eğirdir-See zerfällt in zwei" },
    description: { tr: "Türkiye'nin ikinci büyük tatlı su gölü Eğirdir kritik kotun altına indi; sığ kısımlar karaya döndü. Gölden her yıl elma bahçelerine salma sulamayla büyük miktarda su çekiliyor.", en: "Lake Eğirdir, Türkiye's second-largest freshwater lake, has dropped below its critical level, and the shallows have turned to land. Every year a large volume is drawn from it to flood-irrigate apple orchards.", de: "Der Eğirdir-See, der zweitgrößte Süßwassersee der Türkei, ist unter seinen kritischen Pegel gefallen, die Flachwasser sind zu Land geworden. Jedes Jahr wird viel Wasser für die Flutbewässerung von Apfelplantagen entnommen." },
    location: { provinces: ['Isparta'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "NTV: Eğirdir Gölü 2028 yılında ikiye ayrılma tehlikesi yaşıyor", url: 'https://www.ntv.com.tr/turkiye/egirdir-golu-2028-yilinda-ikiye-ayrilma-tehlikesi-yasiyor,jy0jrd4-wU6xpC7EkoOTMQ', status: 'partly-verified' },
      { label: "DHA: kritik seviye altına inen gölden vahşi sulama devam ediyor", url: 'https://www.dha.com.tr/gundem/kritik-seviye-altina-inen-golden-vahsi-sulama-devam-ediyor-2310059', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kritik Kotun Altında Sulama Çekimini Durdur", en: "Stop Irrigation Draws Below the Critical Level", de: "Unter dem kritischen Pegel keine Bewässerung" },
        effects: { budget: -20, happiness: -15, cleanliness: +16 },
        outcome: {
          what: { tr: "Gölden sulama durdu, bahçeler sezonun sonunu susuz geçirdi. Elma üreticileri valilik önünde toplandı.", en: "Irrigation from the lake stopped and the orchards went without water for the end of the season. Apple growers gathered outside the governor's office.", de: "Die Bewässerung aus dem See stoppte, die Plantagen blieben das Saisonende ohne Wasser. Apfelbauern versammelten sich vor dem Gouverneursamt." },
          why: { tr: "Kritik kot, gölün kendini toparlayabileceği son sınırdır. Altına inildikten sonra her litre içme suyundan ve gölün canlılarından alınır.", en: "The critical level is the last point from which the lake can recover. Below it, every litre is taken from drinking water and from the lake's own life.", de: "Der kritische Pegel ist die letzte Grenze, von der sich der See erholen kann. Darunter geht jeder Liter auf Kosten des Trinkwassers und des Lebens im See." }
        }
      },
      {
        text: { tr: "Salma Sulamadan Damlaya Geçişi Finanse Et", en: "Fund the Switch from Flood to Drip", de: "Umstieg von Flut- auf Tropfbewässerung fördern" },
        effects: { budget: -100, happiness: +6, cleanliness: +8 },
        outcome: {
          what: { tr: "Bahçelere damla sistemi kuruldu, gölden çekim azaldı. Bazı üreticiler kazandıkları suyla bahçe genişletmeye başladı.", en: "Drip systems went into the orchards and draws from the lake fell. Some growers began using the water they saved to expand their orchards.", de: "Die Plantagen bekamen Tropfsysteme, die Entnahme aus dem See sank. Manche Bauern nutzten das gesparte Wasser, um ihre Plantagen zu vergrößern." },
          why: { tr: "Salma sulamanın çoğu buharlaşır ve toprağa kaçar; damla bunu keser. Ama tasarruf edilen su yeni bahçeye giderse göl yine kaybeder.", en: "Most flood irrigation evaporates or soaks away; drip stops that. But if the saved water goes to new orchards, the lake loses anyway.", de: "Bei Flutbewässerung verdunstet oder versickert das meiste; Tropfen verhindert das. Fließt das Gesparte aber in neue Plantagen, verliert der See trotzdem." }
        }
      },
      {
        text: { tr: "Hasat Önemli, Sulama Sürsün", en: "The Harvest Matters, Keep Irrigating", de: "Die Ernte zählt, weiter bewässern" },
        effects: { budget: +20, happiness: +8, cleanliness: -15 },
        outcome: {
          what: { tr: "Elmalar sulandı, hasat iyi geçti. Kıyıda balçık ve koku çıktı; balıkçı tekneleri karada kaldı.", en: "The apples were watered and the harvest went well. Mud and a smell appeared on the shore, and fishing boats were left on dry land.", de: "Die Äpfel wurden bewässert, die Ernte war gut. Am Ufer kamen Schlamm und Geruch, Fischerboote lagen auf dem Trockenen." },
          why: { tr: "Bir göl yıllarca biriktirdiğini bir kurak yazda kaybedebilir. Hasat bir yıllık gelir, göl bir bölgenin içme suyudur.", en: "A lake can lose in one dry summer what it took years to gather. A harvest is a year's income; the lake is a region's drinking water.", de: "Ein See kann in einem trockenen Sommer verlieren, was er in Jahren gesammelt hat. Eine Ernte ist ein Jahreseinkommen, der See das Trinkwasser einer Region." }
        }
      }
    ]
  },
  {
    id: 'anatolian-mogan-sewage',
    regionId: 'anatolian',
    title: { tr: "Mogan'a Yağmur Hattından Atık Su", en: "Sewage in Lake Mogan's Storm Drain", de: "Abwasser im Regenkanal zum Mogan-See" },
    description: { tr: "Ankara Gölbaşı'ndaki Mogan Gölü özel çevre koruma bölgesi. Bakanlık, bir yağmur suyu hattından göle arıtılmamış atık su aktığını bildirdi ve ceza kesti; belediye bunu reddediyor. Kıyıda yosun ve koku var.", en: "Lake Mogan in Gölbaşı, Ankara, is a specially protected area. The ministry says untreated wastewater is reaching the lake through a storm drain and has issued a fine; the municipality denies it. There is algae and a smell on the shore.", de: "Der Mogan-See in Gölbaşı bei Ankara ist ein besonderes Schutzgebiet. Das Ministerium meldet ungeklärtes Abwasser aus einem Regenwasserkanal und hat eine Strafe verhängt; die Stadt bestreitet das. Am Ufer gibt es Algen und Geruch." },
    location: { provinces: ['Ankara'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "NTV: Mogan'a atık su için Ankara Büyükşehir'e 1,6 milyon lira ceza (2026)", url: 'https://www.ntv.com.tr/gundem/ankara-buyuksehir-belediyesine-16-milyon-lira-ceza-1725006', status: 'partly-verified' },
      { label: "Hürriyet: Mogan'da çevre felaketi (2012)", url: 'https://www.hurriyet.com.tr/mogan-da-cevre-felaketi-21789001', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Yağmur Hatlarını Tek Tek Tara, Kaçak Bağlantıları Kes", en: "Survey Every Storm Drain, Cut Illegal Links", de: "Alle Regenkanäle prüfen, Fehlanschlüsse kappen" },
        effects: { budget: -60, happiness: -4, cleanliness: +15 },
        outcome: {
          what: { tr: "Kamera robotlarıyla hatlar tarandı, iki site ve bir şantiyenin atık suyu yağmur hattına bağlı çıktı. Bağlantılar kesildi, site yönetimleri itiraz etti.", en: "Camera robots surveyed the lines: two housing estates and a building site had their sewage connected to the storm drain. The links were cut and the estates objected.", de: "Kamerarobotern zufolge hingen zwei Wohnanlagen und eine Baustelle mit ihrem Abwasser am Regenkanal. Die Anschlüsse wurden gekappt, die Hausverwaltungen widersprachen." },
          why: { tr: "Yağmur suyu hatları arıtmaya değil doğrudan göle gider. Tek bir kaçak bağlantı, koruma bölgesinin bütün kurallarını delebilir.", en: "Storm drains lead straight to the lake, not to treatment. A single illegal connection can bypass every rule of a protected area.", de: "Regenkanäle führen direkt in den See, nicht in die Kläranlage. Ein einziger Fehlanschluss kann alle Regeln eines Schutzgebiets aushebeln." }
        }
      },
      {
        text: { tr: "Dip Çamurunu Temizle", en: "Dredge the Lake Bed", de: "Den Seegrund ausbaggern" },
        effects: { budget: -110, happiness: +8, cleanliness: +6 },
        outcome: {
          what: { tr: "Kıyıdaki kokulu çamur çekildi, sahil yeniden piknikçiyle doldu. Boru hattı aynı kaldı.", en: "The smelly mud along the shore was pumped out and picnickers came back to the beach. The pipe stayed as it was.", de: "Der stinkende Schlamm am Ufer wurde abgepumpt, Picknicker kehrten zurück. Das Rohr blieb, wie es war." },
          why: { tr: "Dip çamuru yılların birikimidir; temizlemek iyi gelir. Ama giriş açık kaldıkça yeni çamur birikir.", en: "Bed mud is years of build-up, and clearing it helps. But as long as the inflow stays open, new mud builds up.", de: "Der Schlamm ist das Ergebnis von Jahren, ihn zu entfernen hilft. Doch solange der Zufluss offen bleibt, bildet sich neuer." }
        }
      },
      {
        text: { tr: "Belediyeyle Kavga Etme, Ceza Yeter", en: "Don't Fight the Municipality, the Fine Is Enough", de: "Kein Streit mit der Stadt, die Strafe reicht" },
        effects: { budget: +20, happiness: 0, cleanliness: -12 },
        outcome: {
          what: { tr: "Ceza kesildi, boru yerinde kaldı. Bir süre sonra gölün güneyinde balık ölümleri görüldü.", en: "The fine was issued and the pipe stayed. Some time later, fish died in the south of the lake.", de: "Die Strafe wurde verhängt, das Rohr blieb. Einige Zeit später starben im Süden des Sees Fische." },
          why: { tr: "Bir kamu kurumuna kesilen ceza başka bir kamu kasasından ödenir. Kimse cebinden ödemiyorsa ceza davranışı değiştirmez.", en: "A fine on a public body is paid out of another public purse. When nobody pays from their own pocket, the fine changes nothing.", de: "Eine Strafe gegen eine Behörde wird aus einer anderen öffentlichen Kasse bezahlt. Zahlt niemand aus eigener Tasche, ändert die Strafe nichts." }
        }
      }
    ]
  },
  {
    id: 'anatolian-alpu-coal',
    regionId: 'anatolian',
    title: { tr: "Alpu Ovasına Kömürlü Santral", en: "A Coal Plant on the Alpu Plain", de: "Ein Kohlekraftwerk in der Alpu-Ebene" },
    description: { tr: "Eskişehir'in verimli Alpu Ovası'na kömürlü termik santral projesi yeniden masada. Danıştay daha önce kamu yararının tarımı korumak olduğuna karar vermişti; çiftçiler yine karşı, santrali isteyenler yerli kömür diyor.", en: "The plan for a coal power plant on Eskişehir's fertile Alpu Plain is back on the table. The top administrative court had ruled that protecting the farmland was in the public interest; farmers object again, and the plant's backers speak of domestic coal.", de: "Der Plan für ein Kohlekraftwerk auf der fruchtbaren Alpu-Ebene bei Eskişehir liegt wieder auf dem Tisch. Das oberste Verwaltungsgericht hatte entschieden, dass der Schutz des Ackerlands im öffentlichen Interesse liegt; die Bauern sind erneut dagegen, die Befürworter sprechen von heimischer Kohle." },
    location: { provinces: ['Eskişehir'] },
    tags: { pollution: ['air', 'landuse', 'energy'] },
    sources: [
      { label: "BirGün: Alpu Ovası tarım arazisi kalsın", url: 'https://www.birgun.net/haber/alpu-ovasi-tarim-arazisi-kalsin-223270', status: 'partly-verified' },
      { label: "Greenpeace Türkiye: Eskişehir'de Danıştay'ın kararı, kamu yararı tarımın korunmasıdır", url: 'https://www.greenpeace.org/turkey/blog/eskisehirde-danistayin-karari-kamu-yarari-tarimin-korunmasidir/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Projeyi Kalıcı Olarak İptal Et, Ovayı Koru", en: "Cancel It for Good, Protect the Plain", de: "Endgültig absagen, die Ebene schützen" },
        effects: { budget: -50, happiness: +10, cleanliness: +12 },
        outcome: {
          what: { tr: "Proje iptal edildi, ova tarımda kaldı. Kömür havzasında iş bekleyen gençler hayal kırıklığına uğradı.", en: "The project was cancelled and the plain stayed farmland. Young people hoping for jobs in the coal field were disappointed.", de: "Das Projekt wurde abgesagt, die Ebene blieb Ackerland. Junge Leute, die auf Arbeit im Kohlerevier gehofft hatten, waren enttäuscht." },
          why: { tr: "Verimli ova bir kez madene ve küle açılırsa geri dönmez. Elektriğin başka kaynağı vardır, aynı toprağın yoktur.", en: "Once a fertile plain is opened to mining and ash, it does not come back. Electricity has other sources; this soil does not.", de: "Ist eine fruchtbare Ebene einmal für Bergbau und Asche geöffnet, kehrt sie nicht zurück. Strom hat andere Quellen, dieser Boden nicht." }
        }
      },
      {
        text: { tr: "Aynı Bütçeyle Rüzgâr ve Güneş İhalesi Aç", en: "Tender Wind and Solar with the Same Budget", de: "Mit demselben Geld Wind und Sonne ausschreiben" },
        effects: { budget: -90, happiness: +2, cleanliness: +15 },
        outcome: {
          what: { tr: "Kömür yerine yenilenebilir ihale açıldı. Kömür havzasındaki işçiler iş güvencesi istedi, yeni işlerin çoğu başka ilçelere gitti.", en: "A renewables tender replaced the coal plan. Coal-field workers asked for job guarantees, and most of the new jobs went to other districts.", de: "Statt Kohle wurden Erneuerbare ausgeschrieben. Die Arbeiter im Kohlerevier forderten Arbeitsplatzgarantien, die meisten neuen Jobs gingen in andere Bezirke." },
          why: { tr: "Enerji ihtiyacı gerçek, ama kömür tek cevap değil. Geçişin bedeli, kömürden geçinmeyi bekleyenlere düşmemeli.", en: "The need for energy is real, but coal is not the only answer. The cost of the switch should not fall on those who expected to live from coal.", de: "Der Energiebedarf ist real, doch Kohle ist nicht die einzige Antwort. Die Kosten des Umstiegs sollten nicht bei denen landen, die von der Kohle leben wollten." }
        }
      },
      {
        text: { tr: "Yerli Kömür Stratejik, Santrali Yap", en: "Domestic Coal Is Strategic, Build It", de: "Heimische Kohle ist strategisch, bauen" },
        effects: { budget: +90, happiness: -12, cleanliness: -18 },
        outcome: {
          what: { tr: "İnşaat başladı. Ova köylerinde mahkeme davaları ve nöbetler başladı; tabip odası erken ölüm tahminlerini yayımladı.", en: "Construction began. Lawsuits and vigils started in the plain's villages, and the medical association published premature death estimates.", de: "Der Bau begann. In den Dörfern der Ebene begannen Klagen und Mahnwachen, die Ärztekammer veröffentlichte Schätzungen zu vorzeitigen Todesfällen." },
          why: { tr: "Kömürün ucuzluğu, hava kirliliği ve toprak kaybı hesaba katılmadığı için ucuz görünür. Bu bedeli santralin değil ovanın insanları öder.", en: "Coal looks cheap because air pollution and lost soil are left out of the sum. The plain's people pay that cost, not the plant.", de: "Kohle wirkt billig, weil Luftverschmutzung und verlorener Boden nicht mitgerechnet werden. Diese Kosten zahlen die Menschen der Ebene, nicht das Kraftwerk." }
        }
      }
    ]
  },
  {
    id: 'anatolian-karapinar-solar',
    regionId: 'anatolian',
    seasons: [0, 1],
    title: { tr: "Karapınar'da Güneş Tarlası", en: "A Solar Field at Karapınar", de: "Ein Solarfeld bei Karapınar" },
    description: { tr: "Konya Karapınar'daki dev güneş santralinin yanına yeni bir saha isteniyor. Arazi tuzlu ve çorak, ama çobanlar burayı mera olarak kullanıyor ve rüzgârın taşıdığı kumdan korkuyor.", en: "A new site is wanted next to the huge solar plant at Karapınar, Konya. The land is salty and barren, but herders graze their flocks here and fear the sand the wind carries.", de: "Neben dem riesigen Solarpark bei Karapınar in Konya soll eine neue Fläche entstehen. Der Boden ist salzig und karg, doch Hirten weiden hier ihre Herden und fürchten den Sand, den der Wind trägt." },
    location: { provinces: ['Konya'] },
    tags: { pollution: ['energy', 'landuse', 'soil'] },
    sources: [
      { label: "Wikipedia: Karapınar güneş santrali", url: 'https://en.wikipedia.org/wiki/Karap%C4%B1nar_solar_power_plant', status: 'partly-verified' },
      { label: "Dünya: güneş tarlası 2 milyon eve ışık, koyunlara otlak olacak", url: 'https://www.dunya.com/enerji/gunes-tarlasi-2-milyon-eve-isik-koyunlara-otlak-olacak-haberi-705608', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Panellerin Altını Meraya Aç", en: "Open the Ground Under the Panels for Grazing", de: "Unter den Modulen beweiden lassen" },
        effects: { budget: -30, happiness: +3, cleanliness: +8 },
        outcome: {
          what: { tr: "Paneller koyunun geçeceği yükseklikte kuruldu, çobanlar sahaya girebildi. Panel gölgesinde ot daha uzun yeşil kaldı.", en: "The panels were mounted high enough for sheep, and herders could enter the site. Grass stayed green longer in the panels' shade.", de: "Die Module wurden schafhoch montiert, die Hirten durften hinein. Im Schatten blieb das Gras länger grün." },
          why: { tr: "Çorak arazide panel, toprağı rüzgârdan ve güneşten koruyan bir örtü olabilir. Merayı kapatmak yerine birlikte kullanmak itirazı da azaltır.", en: "On barren land, panels can be a cover that shields the soil from wind and sun. Sharing the pasture instead of closing it also takes the heat out of the objections.", de: "Auf kargem Boden können Module eine Decke sein, die den Boden vor Wind und Sonne schützt. Die Weide zu teilen statt zu schließen, dämpft auch den Widerstand." }
        }
      },
      {
        text: { tr: "Sahayı Çitle Kapat, Kasaya Kira Gelsin", en: "Fence It Off and Collect the Rent", de: "Einzäunen und Pacht kassieren" },
        effects: { budget: +60, happiness: -10, cleanliness: +5 },
        outcome: {
          what: { tr: "Saha çitlendi, kira bölge kasasına girdi. Çobanlar sürülerini daha uzak ve daha zayıf meralara götürdü.", en: "The site was fenced and the rent went into the region's treasury. Herders drove their flocks to pastures that were further and poorer.", de: "Die Fläche wurde eingezäunt, die Pacht floss in die Regionalkasse. Die Hirten zogen auf entferntere, kärgere Weiden." },
          why: { tr: "Temiz enerji de arazi ister. Çorak görünen toprak birinin geçimidir; onu hesaba katmayan proje yerelde direnişle karşılaşır.", en: "Clean energy needs land too. Ground that looks barren is someone's living; a project that ignores it meets resistance locally.", de: "Auch saubere Energie braucht Land. Boden, der karg aussieht, ist jemandes Lebensgrundlage; ein Projekt, das das ignoriert, stößt vor Ort auf Widerstand." }
        }
      },
      {
        text: { tr: "Yeni Sahayı Reddet", en: "Refuse the New Site", de: "Neue Fläche ablehnen" },
        effects: { budget: -10, happiness: +6, cleanliness: -6 },
        outcome: {
          what: { tr: "Mera olduğu gibi kaldı. Elektrik açığı kömürlü santrallerin daha uzun çalışmasıyla kapandı.", en: "The pasture stayed as it was. The power gap was filled by running coal plants for longer.", de: "Die Weide blieb, wie sie war. Die Stromlücke schlossen länger laufende Kohlekraftwerke." },
          why: { tr: "Kurulmayan güneş santralinin elektriği bir yerden gelir. Çoğu zaman o yer, havayı kirleten bir bacadır.", en: "The power a solar plant would have made comes from somewhere else. Often that somewhere is a smokestack.", de: "Der Strom, den der Solarpark erzeugt hätte, kommt anderswoher. Oft ist dieses Anderswo ein Schornstein." }
        }
      }
    ]
  },
  {
    id: 'blacksea-catalagzi-ash',
    regionId: 'blacksea',
    seasons: [3, 0],
    title: { tr: "Çatalağzı Bacaların Gölgesinde", en: "Çatalağzı in the Shadow of the Stacks", de: "Çatalağzı im Schatten der Schornsteine" },
    description: { tr: "Zonguldak Çatalağzı'nda kömürlü santraller evlerin hemen yanında. Yıllık ortalama ince toz, Dünya Sağlık Örgütü sınırının neredeyse üç katı; balkonlara kül yağıyor.", en: "In Çatalağzı, Zonguldak, coal plants stand right beside the houses. The yearly average for fine dust is almost three times the WHO limit, and ash settles on the balconies.", de: "In Çatalağzı bei Zonguldak stehen Kohlekraftwerke direkt neben den Häusern. Im Jahresmittel liegt der Feinstaub fast beim Dreifachen des WHO-Grenzwerts, Asche legt sich auf die Balkone." },
    location: { provinces: ['Zonguldak'] },
    tags: { pollution: ['air', 'energy'] },
    sources: [
      { label: "Greenpeace Türkiye: Zonguldak'ta kömür endüstrisinin halk sağlığı ve çevre etkisi", url: 'https://www.greenpeace.org/turkey/raporlar/zonguldakta-komur-endustrisinin-halk-sagligi-ve-cevre-uzerindeki-etkisinin-analizi/', status: 'partly-verified' },
      { label: "HEAL: Zonguldak kömür ve sağlık bilgi notu", url: 'https://www.env-health.org/wp-content/uploads/2022/01/CC_Briefing-Turkey_Zonguldak_TR.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Filtresi Eksik Santrale Kapatma Tarihi Ver", en: "Set a Closing Date for Plants Without Filters", de: "Schließungstermin für Kraftwerke ohne Filter" },
        effects: { budget: -40, happiness: -8, cleanliness: +16 },
        outcome: {
          what: { tr: "Filtre yatırımını tamamlamayan santrale bir yıllık süre verildi. Madenci sendikası iş kaybına karşı yürüdü.", en: "A plant that had not finished its filter upgrade got one year. The miners' union marched against job losses.", de: "Ein Kraftwerk ohne fertige Filter bekam ein Jahr Frist. Die Bergarbeitergewerkschaft demonstrierte gegen Jobverluste." },
          why: { tr: "Çevre yatırımını tamamlamadan çalışmaya devam eden santral, maliyetini çevresindeki ciğerlere yükler. Süre vermek kuralı ciddiye alır.", en: "A plant that keeps running without finishing its environmental upgrade puts its cost into the lungs around it. A deadline makes the rule mean something.", de: "Ein Kraftwerk, das ohne fertige Umweltnachrüstung weiterläuft, lädt seine Kosten in die Lungen ringsum ab. Eine Frist nimmt die Regel ernst." }
        }
      },
      {
        text: { tr: "Kül Sahasını Kapat, Mahallede Toz Ölç", en: "Cover the Ash Dump, Measure Dust in Town", de: "Aschehalde abdecken, Staub im Ort messen" },
        effects: { budget: -60, happiness: +6, cleanliness: +6 },
        outcome: {
          what: { tr: "Açık kül yığını örtüldü ve sulandı, mahalleye ölçüm istasyonu kondu. Bacalar aynı çalıştı.", en: "The open ash pile was covered and watered, and a monitoring station went up in the neighbourhood. The stacks ran as before.", de: "Die offene Aschehalde wurde abgedeckt und befeuchtet, im Viertel eine Messstation aufgestellt. Die Schornsteine liefen weiter." },
          why: { tr: "Açık kül sahaları rüzgârla mahalleye taşınır; örtmek hızlı bir kazançtır. Ama ince tozun asıl kaynağı bacadır.", en: "Open ash dumps blow into town with the wind, and covering them is a quick gain. But the main source of fine dust is the stack.", de: "Offene Aschehalden wehen mit dem Wind in den Ort, sie abzudecken ist ein schneller Gewinn. Die Hauptquelle des Feinstaubs ist aber der Schornstein." }
        }
      },
      {
        text: { tr: "Santraller Tam Güç Çalışsın", en: "Run the Plants at Full Power", de: "Kraftwerke auf voller Leistung" },
        effects: { budget: +50, happiness: +4, cleanliness: -15 },
        outcome: {
          what: { tr: "Santraller tam kapasite çalıştı, maden işleri korundu. Kış boyunca okulların teneffüsleri içeride yapıldı.", en: "The plants ran at full capacity and mining jobs were kept. All winter, school breaks were held indoors.", de: "Die Kraftwerke liefen mit voller Leistung, die Bergbaujobs blieben. Den ganzen Winter verbrachten die Schulen ihre Pausen drinnen." },
          why: { tr: "Kömürün işi ile kömürün havası aynı kasabadadır. Birini korurken öbürünü görmezden gelmek, bedeli çocuklara bırakır.", en: "Coal's jobs and coal's air are in the same town. Protecting one while ignoring the other leaves the bill to the children.", de: "Die Jobs der Kohle und ihre Luft sind in derselben Stadt. Das eine zu schützen und das andere zu übersehen, überlässt die Rechnung den Kindern." }
        }
      }
    ]
  },
  {
    id: 'blacksea-airport-quarry',
    regionId: 'blacksea',
    title: { tr: "Deniz Dolgusu İçin Dağ Kazıldı", en: "A Mountain Dug Up for a Sea Fill", de: "Ein Berg für eine Meeresaufschüttung" },
    description: { tr: "Rize-Artvin Havalimanı için denize on milyonlarca ton taş döküldü. Şimdi limanın genişlemesi için yeni dolgu isteniyor; taşın çıkarıldığı vadide dere küçüldü, köylüler toz ve patlatmadan şikâyetçi.", en: "Tens of millions of tonnes of rock were tipped into the sea for the Rize-Artvin Airport. Now new fill is wanted to extend the port; in the valley the stone came from, the stream has shrunk, and villagers complain of dust and blasting.", de: "Für den Flughafen Rize-Artvin wurden viele Millionen Tonnen Gestein ins Meer geschüttet. Jetzt soll für eine Hafenerweiterung neu aufgeschüttet werden; im Tal, aus dem der Stein kam, ist der Bach geschrumpft, und die Dorfbewohner klagen über Staub und Sprengungen." },
    location: { provinces: ['Rize', 'Artvin'] },
    tags: { pollution: ['marine', 'landuse'] },
    sources: [
      { label: "CNN Türk: Rize-Artvin Havalimanı'nda denize günde 80 bin ton taş dökülüyor", url: 'https://cnnturk.com/turkiye/rize-artvin-havalimaninda-denize-gunde-80-bin-ton-tas-dokuluyor-869321', status: 'partly-verified' },
      { label: "Sözcü: İkizdere'den önce Kanlımezra yok oldu", url: 'https://www.sozcu.com.tr/ikizdereden-once-kanlimezra-yok-oldu-wp6415815', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Yeni Dolguyu Reddet, Mevcut Limanı Verimli Kullan", en: "Refuse New Fill, Use the Existing Port Better", de: "Keine neue Aufschüttung, bestehenden Hafen besser nutzen" },
        effects: { budget: -30, happiness: -6, cleanliness: +14 },
        outcome: {
          what: { tr: "Genişleme yerine mevcut rıhtımların sırası düzenlendi. Liman şirketi kapasitenin yetmediğini söyledi.", en: "Instead of expanding, the use of the existing quays was reorganised. The port company said capacity was not enough.", de: "Statt zu erweitern, wurde die Nutzung der Kais neu geordnet. Die Hafengesellschaft meinte, die Kapazität reiche nicht." },
          why: { tr: "Karadeniz kıyısı dar; her dolgu hem denizden hem de taşın çıktığı vadiden alır. Var olanı verimli kullanmak iki yeri de korur.", en: "The Black Sea coast is narrow; every fill takes from both the sea and the valley the stone came from. Using what exists better spares both.", de: "Die Schwarzmeerküste ist schmal; jede Aufschüttung nimmt dem Meer und dem Tal, aus dem der Stein kommt. Das Vorhandene besser zu nutzen schont beide." }
        }
      },
      {
        text: { tr: "Dolguya İzin Ver, Ocağı Rehabilite Ettir", en: "Allow the Fill, Require Quarry Restoration", de: "Aufschüttung erlauben, Steinbruch renaturieren lassen" },
        dirty: false, // allowed only under strict terms
        effects: { budget: +40, happiness: +4, cleanliness: -6 },
        outcome: {
          what: { tr: "Dolgu başladı; şirket iş bitince ocağı toprakla örtüp ağaçlandırmayı taahhüt etti. Dere yatağı yol olarak kullanılmaya devam etti.", en: "The fill began; the company pledged to cover and replant the quarry when done. The stream bed went on being used as a road.", de: "Die Aufschüttung begann; die Firma versprach, den Bruch danach abzudecken und aufzuforsten. Das Bachbett diente weiter als Straße." },
          why: { tr: "Rehabilitasyon sözü zararı ertelenmiş bir faturaya çevirir. Söz verildiği gibi yerine getirilse bile vadi on yıllar boyunca eskisi olmaz.", en: "A restoration pledge turns the damage into a deferred bill. Even if it is kept, the valley will not be what it was for decades.", de: "Ein Renaturierungsversprechen macht den Schaden zu einer aufgeschobenen Rechnung. Selbst wenn es gehalten wird, ist das Tal jahrzehntelang nicht mehr dasselbe." }
        }
      },
      {
        text: { tr: "Liman Büyüsün, Taş Nereden Gelirse", en: "Let the Port Grow, Wherever the Stone Comes From", de: "Hafen wachsen lassen, egal woher der Stein" },
        effects: { budget: +80, happiness: -8, cleanliness: -15 },
        outcome: {
          what: { tr: "İki yeni ocak açıldı, dolgu hızla ilerledi. Kıyıdaki balıkçılar dolgu çevresinde balığın kaçtığını söyledi.", en: "Two new quarries opened and the fill went fast. Fishers along the shore said the fish fled from around the fill.", de: "Zwei neue Steinbrüche öffneten, die Aufschüttung ging schnell voran. Die Fischer an der Küste sagten, die Fische mieden die Umgebung." },
          why: { tr: "Deniz dolgusu kıyının akıntısını ve sığlığını değiştirir; taşı çıkan dağ da kendi suyunu kaybeder. Tek bir projenin iki ayrı zarar yeri vardır.", en: "A sea fill changes the coast's currents and shallows; the mountain the stone came from loses its own water. One project damages two places.", de: "Eine Meeresaufschüttung verändert Strömung und Flachwasser der Küste; der Berg, aus dem der Stein kommt, verliert sein Wasser. Ein Projekt schadet an zwei Orten." }
        }
      }
    ]
  },
  {
    id: 'blacksea-kizilirmak-delta',
    regionId: 'blacksea',
    seasons: [0, 3],
    title: { tr: "Kızılırmak Deltası Geri Çekiliyor", en: "The Kızılırmak Delta Is Retreating", de: "Das Kızılırmak-Delta weicht zurück" },
    description: { tr: "Samsun'daki Kızılırmak Deltası, kuşlar için uluslararası öneme sahip bir sulak alan. Nehrin taşıdığı kum yukarıdaki barajlarda kalıyor; kıyı geri çekiliyor, deniz tarlalara yaklaşıyor.", en: "The Kızılırmak Delta in Samsun is a wetland of international importance for birds. The sand the river carries is trapped behind the dams upstream; the coast is retreating, and the sea is creeping towards the fields.", de: "Das Kızılırmak-Delta bei Samsun ist ein international bedeutendes Feuchtgebiet für Vögel. Der Sand des Flusses bleibt hinter den Dämmen flussaufwärts; die Küste weicht zurück, das Meer rückt auf die Felder zu." },
    location: { provinces: ['Samsun'] },
    tags: { pollution: ['biodiversity', 'landuse', 'marine'] },
    sources: [
      { label: "CNN Türk: Kızılırmak Deltası küçülüyor", url: 'https://cnnturk.com/turkiye/kizilirmak-deltasi-kuculuyor-1647086', status: 'partly-verified' },
      { label: "Ramsar: Kızılırmak Deltası alan bilgi kaydı", url: 'https://rsis.ramsar.org/ris/942', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Barajlarda Sediment Geçişini Zorunlu Kıl", en: "Require Sediment Flushing at the Dams", de: "Sedimentdurchgang an den Dämmen vorschreiben" },
        effects: { budget: -70, happiness: -6, cleanliness: +15 },
        outcome: {
          what: { tr: "Barajlar bahar taşkınlarında birikmiş kumun bir kısmını aşağı bırakmaya başladı. Enerji üretimi o haftalarda düştü.", en: "During spring floods the dams began releasing part of their trapped sand downstream. Power output fell in those weeks.", de: "Bei den Frühjahrshochwassern gaben die Dämme einen Teil des gestauten Sandes flussabwärts ab. In diesen Wochen sank die Stromerzeugung." },
          why: { tr: "Delta, nehrin getirdiği kumla var olur. Kum gelmezse dalga kıyıyı yer; set çekmek sorunu yalnızca yandaki kumsala kaydırır.", en: "A delta exists because of the sand the river brings. Without it, the waves eat the shore, and sea walls only push the problem onto the next beach.", de: "Ein Delta existiert durch den Sand, den der Fluss bringt. Fehlt er, fressen die Wellen die Küste, und Schutzmauern verschieben das Problem nur zum nächsten Strand." }
        }
      },
      {
        text: { tr: "Kıyıya Dalgakıran ve Mahmuz Yap", en: "Build Breakwaters and Groynes", de: "Wellenbrecher und Buhnen bauen" },
        effects: { budget: -100, happiness: +8, cleanliness: +2 },
        outcome: {
          what: { tr: "Tarlaların önüne taş mahmuzlar dizildi, erozyon orada yavaşladı. Birkaç kilometre ötede kıyı daha hızlı aşınmaya başladı.", en: "Stone groynes lined the shore in front of the fields, and erosion slowed there. A few kilometres away the coast began to wear away faster.", de: "Vor den Feldern wurden Steinbuhnen gesetzt, dort verlangsamte sich die Erosion. Ein paar Kilometer weiter begann die Küste schneller abzutragen." },
          why: { tr: "Delta kıyısında yapılan koruma yapılarının erozyonu tam önleyemediği ölçüldü. Kum gelmedikçe sert yapılar zararı yalnız yer değiştirir.", en: "Studies of the delta found that coastal protection structures did not fully stop erosion. As long as no sand arrives, hard structures only move the damage.", de: "Messungen am Delta zeigen, dass Küstenschutzbauten die Erosion nicht ganz stoppen. Solange kein Sand kommt, verlagern harte Bauten nur den Schaden." }
        }
      },
      {
        text: { tr: "Deniz Alır, Doğal Süreç", en: "The Sea Takes It, That's Nature", de: "Das Meer holt es sich, das ist Natur" },
        effects: { budget: 0, happiness: -10, cleanliness: -10 },
        outcome: {
          what: { tr: "Bir kış fırtınasında iki tarla tuzlu suyla doldu. Lagünlerden biri denize açıldı, üreyen kuşlar başka yere gitti.", en: "In a winter storm two fields flooded with salt water. One of the lagoons broke open to the sea, and the breeding birds went elsewhere.", de: "Bei einem Wintersturm liefen zwei Felder mit Salzwasser voll. Eine Lagune brach zum Meer durch, die Brutvögel zogen weg." },
          why: { tr: "Kıyının gerilemesi doğal değil, nehrin kumunu tutan barajların sonucudur. Doğal denilen şey, insan eliyle değişmiş bir dengedir.", en: "The retreat is not natural; it is the result of dams holding back the river's sand. What gets called nature here is a balance changed by human hands.", de: "Der Rückgang ist nicht natürlich, sondern Folge der Dämme, die den Sand zurückhalten. Was hier Natur genannt wird, ist ein von Menschenhand verändertes Gleichgewicht." }
        }
      }
    ]
  },
  {
    id: 'eastern-munzur-dam',
    regionId: 'eastern',
    seasons: [1, 2],
    title: { tr: "Munzur Vadisi'nde Baraj", en: "A Dam in the Munzur Valley", de: "Ein Damm im Munzur-Tal" },
    description: { tr: "1971'den beri milli park olan Tunceli'deki Munzur Vadisi için baraj ve HES projeleri yeniden gündemde. Mahkemeler bazılarını iptal etti; Dersimliler vadinin hem doğası hem inancı için kutsal olduğunu söylüyor.", en: "Dam and hydropower plans are back on the table for the Munzur Valley in Tunceli, a national park since 1971. Courts have cancelled some of them; the people of Dersim say the valley is sacred, for its nature and for their faith.", de: "Für das Munzur-Tal in Tunceli, seit 1971 Nationalpark, sind Damm- und Wasserkraftpläne wieder auf dem Tisch. Gerichte haben einige gekippt; die Menschen in Dersim sagen, das Tal sei heilig, wegen seiner Natur und ihres Glaubens." },
    location: { provinces: ['Tunceli'] },
    tags: { pollution: ['water', 'biodiversity', 'heritage'] },
    sources: [
      { label: "Bianet: Tunceli Barosu, Munzur'da acele kamulaştırmalar hukuka aykırı", url: 'https://bianet.org/haber/tunceli-barosu-munzur-da-acele-kamulastirmalar-hukuka-aykiri-182706', status: 'partly-verified' },
      { label: "Diken: HES ve baraja yargı engeli, Munzur'da çevreciler kazandı", url: 'https://www.diken.com.tr/?p=627401', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Vadiyi Tamamen Koruma Altına Al", en: "Put the Whole Valley Under Full Protection", de: "Das ganze Tal unter vollen Schutz stellen" },
        effects: { budget: -40, happiness: +4, cleanliness: +12 },
        outcome: {
          what: { tr: "Bütün baraj ve HES projeleri iptal edildi. Bölgeye gelecek enerji yatırımı başka bir havzaya kaydı.", en: "All dam and hydropower plans were cancelled. The energy investment meant for the area moved to another basin.", de: "Alle Damm- und Wasserkraftpläne wurden gestrichen. Die für die Region gedachte Energieinvestition wanderte in ein anderes Einzugsgebiet." },
          why: { tr: "Milli park statüsü bir alanın kullanımını sınırlamak için vardır. Bir yerin kültürel anlamı da onun korunma gerekçesidir.", en: "National park status exists to limit how an area is used. A place's cultural meaning is also a reason to protect it.", de: "Der Nationalparkstatus soll die Nutzung eines Gebiets begrenzen. Auch die kulturelle Bedeutung eines Ortes ist ein Grund, ihn zu schützen." }
        }
      },
      {
        text: { tr: "Yalnız Vadi Dışındaki Küçük Projelere İzin", en: "Allow Only Small Projects Outside the Valley", de: "Nur kleine Projekte außerhalb des Tals" },
        effects: { budget: +30, happiness: +6, cleanliness: +4 },
        outcome: {
          what: { tr: "Ana vadi korundu, yan derelerde iki küçük santral onaylandı. Yan derelerin köylüleri itiraz etti.", en: "The main valley was protected and two small plants were approved on side streams. Villagers on those streams objected.", de: "Das Haupttal blieb geschützt, an Nebenbächen wurden zwei kleine Kraftwerke genehmigt. Die Dorfbewohner dort protestierten." },
          why: { tr: "Uzlaşma ana alanı korur ama yükü kenara taşır. Küçük dereler de alabalığın ve köyün suyudur.", en: "A compromise protects the core but shifts the load to the edges. Small streams are trout water and village water too.", de: "Ein Kompromiss schützt den Kern, verlagert die Last aber an den Rand. Auch kleine Bäche sind Forellen- und Dorfwasser." }
        }
      },
      {
        text: { tr: "Enerji Lazım, Barajı Yap", en: "We Need the Power, Build the Dam", de: "Wir brauchen Strom, den Damm bauen" },
        effects: { budget: +90, happiness: -18, cleanliness: -12 },
        outcome: {
          what: { tr: "Acele kamulaştırma kararları çıktı, inşaat başladı. Vadide nöbetler ve davalar yeniden başladı.", en: "Urgent expropriation orders came out and construction began. Vigils and lawsuits started again in the valley.", de: "Eilige Enteignungsbeschlüsse ergingen, der Bau begann. Im Tal begannen erneut Mahnwachen und Klagen." },
          why: { tr: "Mahkeme kararlarına rağmen ilerleyen proje hem doğayı hem de kurumlara güveni harcar.", en: "A project pushed ahead despite court rulings spends both nature and people's trust in institutions.", de: "Ein Projekt, das trotz Gerichtsurteilen vorangetrieben wird, verbraucht Natur und das Vertrauen in die Institutionen." }
        }
      }
    ]
  },
  {
    id: 'eastern-erzurum-winter-air',
    regionId: 'eastern',
    seasons: [3],
    title: { tr: "Erzurum'un Rüzgârı Kesildi", en: "Erzurum Has Lost Its Wind", de: "Erzurum fehlt der Wind" },
    description: { tr: "Erzurum'da kış uzun, kirli havanın büyük bölümü ısınmadan geliyor. Şehir dağların arasında bir çanakta; yeni yüksek bloklar dumanı dağıtan rüzgârın önünü kesiyor. Bir çevre vakfı, planlara rüzgâr koridoru konmasını öneriyor.", en: "Winter in Erzurum is long, and most of the dirty air comes from heating. The city sits in a bowl among mountains, and new tower blocks stand in the way of the wind that would clear the smoke. An environmental foundation suggests writing wind corridors into the city plan.", de: "Der Winter in Erzurum ist lang, und die schmutzige Luft kommt größtenteils vom Heizen. Die Stadt liegt in einem Kessel zwischen Bergen, und neue Hochhäuser stellen sich dem Wind in den Weg, der den Rauch vertreiben würde. Eine Umweltstiftung schlägt Windschneisen im Stadtplan vor." },
    location: { provinces: ['Erzurum'] },
    tags: { pollution: ['air'] },
    sources: [
      { label: "Erzurum Temiz Hava Eylem Planı 2020-2024 (Çevre Bakanlığı)", url: 'https://webdosya.csb.gov.tr/db/erzurum/menu/thep-2020-2024_20201019103133.pdf', status: 'partly-verified' },
      { label: "CNN Türk: Erzurum'da hava kirliliği alarm veriyor", url: 'https://cnnturk.com/turkiye/erzurumda-hava-kirliligi-alarm-veriyor-909284', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "İmar Planına Rüzgâr Koridoru Koy", en: "Write Wind Corridors into the Plan", de: "Windschneisen in den Stadtplan aufnehmen" },
        effects: { budget: -50, happiness: -8, cleanliness: +15 },
        outcome: {
          what: { tr: "İki vadi ağzı yapıya kapatıldı, planlanan üç bloğun kat sayısı düşürüldü. Arsa sahipleri dava açtı.", en: "Two valley mouths were closed to building and three planned blocks lost floors. The landowners went to court.", de: "Zwei Talöffnungen wurden für Bauten gesperrt, drei geplante Blöcke wurden niedriger. Die Grundbesitzer klagten." },
          why: { tr: "Çanaktaki şehirde dumanı götüren şey rüzgârdır. Binanın yeri bir kez seçilir ve on yıllarca kalır; bu yüzden plan, sobadan daha kalıcı bir hava kararıdır.", en: "In a city in a bowl, it is the wind that carries the smoke away. A building's place is chosen once and stays for decades, which makes the plan a longer-lasting decision about air than any stove.", de: "In einer Kessellage trägt der Wind den Rauch fort. Der Platz eines Gebäudes wird einmal gewählt und bleibt für Jahrzehnte; darum entscheidet der Plan länger über die Luft als jeder Ofen." }
        }
      },
      {
        text: { tr: "Mevcut Binaları Yalıt, Daha Az Yakılsın", en: "Insulate the Buildings, Burn Less", de: "Gebäude dämmen, weniger heizen" },
        effects: { budget: -100, happiness: +8, cleanliness: +10 },
        outcome: {
          what: { tr: "Eski apartmanlar mantolandı, aynı sıcaklık için daha az yakıt yandı. İşler yalnız kısa yaz aylarında yürüdüğü için sıra yavaş ilerledi.", en: "Old apartment blocks were insulated and burned less fuel for the same warmth. Work was only possible in the short summer, so the queue moved slowly.", de: "Alte Wohnblöcke wurden gedämmt und brauchten für dieselbe Wärme weniger Brennstoff. Gearbeitet werden konnte nur im kurzen Sommer, die Warteliste schrumpfte langsam." },
          why: { tr: "Kışı uzun süren yerde yalıtım en çok burada kazandırır. Yakılmayan yakıtın dumanı da olmaz, rüzgâr essin esmesin.", en: "Where winter is this long, insulation pays off more than anywhere else. Fuel that is not burned makes no smoke, whether the wind blows or not.", de: "Wo der Winter so lang ist, lohnt sich Dämmung am meisten. Brennstoff, der nicht verbrannt wird, macht keinen Rauch, ob Wind weht oder nicht." }
        }
      },
      {
        text: { tr: "Yüksek Bloklara İzin Vermeye Devam Et", en: "Keep Approving the Tower Blocks", de: "Weiter Hochhäuser genehmigen" },
        effects: { budget: +50, happiness: +4, cleanliness: -15 },
        outcome: {
          what: { tr: "Harçlar kasaya girdi, yeni daireler hızla satıldı. Ayaz sabahlarda alt katlar güneşi değil dumanı gördü.", en: "The fees came in and the new flats sold fast. On frosty mornings the lower floors saw smoke instead of sun.", de: "Die Gebühren flossen, die neuen Wohnungen verkauften sich schnell. An frostigen Morgen sahen die unteren Stockwerke Rauch statt Sonne." },
          why: { tr: "Her blok tek başına küçük görünür, yan yana dizilince duvar olur. Rüzgâr kesilince aynı miktar yakıt şehri daha çok kirletir.", en: "Each block looks harmless on its own; in a row they make a wall. With the wind cut off, the same amount of fuel pollutes the city more.", de: "Jeder Block für sich wirkt harmlos, in einer Reihe werden sie zur Mauer. Ohne Wind verschmutzt dieselbe Menge Brennstoff die Stadt stärker." }
        }
      }
    ]
  },
  {
    id: 'eastern-malatya-rubble-dust',
    regionId: 'eastern',
    seasons: [0, 1, 2],
    title: { tr: "Deprem Enkazının Tozu", en: "Dust from the Earthquake Rubble", de: "Staub aus dem Erdbebenschutt" },
    description: { tr: "Malatya'da depremden sonra yıkılan binaların molozu şehrin kenarındaki döküm alanlarında dağ oldu. Üniversitenin ölçümünde havadaki lifli toz Dünya Sağlık Örgütü değerlerini aştı; bu ölçümde asbest bulunmadı. Çevredekiler yine de her kamyonla kalkan tozdan şikâyetçi.", en: "In Malatya the rubble from buildings demolished after the earthquake has piled into mountains at dumping sites on the edge of town. University measurements found fibrous dust in the air above WHO values; they found no asbestos. People living nearby still complain about the dust each truck kicks up.", de: "In Malatya türmt sich der Schutt der nach dem Erdbeben abgerissenen Gebäude auf Deponien am Stadtrand zu Bergen. Messungen der Universität fanden faserhaltigen Staub über den WHO-Werten, aber kein Asbest. Die Anwohner klagen trotzdem über den Staub, den jeder Lkw aufwirbelt." },
    location: { provinces: ['Malatya'] },
    tags: { pollution: ['air', 'waste', 'hazard'] },
    sources: [
      { label: "İnönü Üniversitesi: Malatya'da deprem sonrası solunabilir havadaki asbest ve toz", url: 'https://avesis.inonu.edu.tr/yayin/18d7add2-3574-485d-aa78-bf35ca891462/malatya-ilinde-deprem-sonrasinda-solunabilir-havadaki-asbest-ve-toz-konsantrasyonunun-incelenmesi', status: 'partly-verified' },
      { label: "Bianet: depremlerin altıncı ayında asbest riskine yakın mercek", url: 'https://bianet.org/haber/depremlerin-altinci-ayinda-asbest-riskine-yakin-mercek-282136', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Molozu Islat, Ayrıştır, Kırıp Yeniden Kullan", en: "Wet, Sort and Crush the Rubble for Reuse", de: "Schutt befeuchten, sortieren, brechen und wiederverwenden" },
        effects: { budget: -90, happiness: -4, cleanliness: +15 },
        outcome: {
          what: { tr: "Döküm alanına su ve örtü geldi, moloz ayrıştırılıp yol dolgusuna dönüştürüldü. İş yavaşladı, yeniden yapım bekleyenler sabırsızlandı.", en: "Water and covers came to the dumping site, and the rubble was sorted and turned into road fill. Work slowed, and people waiting for rebuilding grew impatient.", de: "Die Deponie bekam Wasser und Abdeckungen, der Schutt wurde sortiert und zu Straßenschotter. Die Arbeit verlangsamte sich, und die Wartenden wurden ungeduldig." },
          why: { tr: "Kuru moloz rüzgârla her gün yeniden havaya kalkar. Islatmak ve örtmek tozu yerinde tutar; ayrıştırmak, tehlikeli parçayı geri kalanından ayırır.", en: "Dry rubble lifts into the air again every day with the wind. Wetting and covering keep the dust in place; sorting separates the dangerous pieces from the rest.", de: "Trockener Schutt wird jeden Tag neu vom Wind aufgewirbelt. Befeuchten und Abdecken halten den Staub fest; Sortieren trennt gefährliche Teile vom Rest." }
        }
      },
      {
        text: { tr: "Döküm Alanını Yerleşimden Uzağa Taşı", en: "Move the Dump Away from Homes", de: "Die Deponie weg von den Häusern verlegen" },
        effects: { budget: -60, happiness: +8, cleanliness: +5 },
        outcome: {
          what: { tr: "Yeni döküm sahası köylerden uzakta açıldı. Kamyon yolları uzadı, taşınan moloz yine açıkta kaldı.", en: "A new dumping site opened away from the villages. The truck routes got longer, and the rubble was still left in the open.", de: "Eine neue Deponie öffnete fern der Dörfer. Die Lkw-Wege wurden länger, der Schutt blieb weiter offen liegen." },
          why: { tr: "Uzaktaki yığın daha az insana toz yutturur ama tozu ortadan kaldırmaz. Açık moloz nerede olursa olsun rüzgârla yayılır.", en: "A pile further away reaches fewer people, but the dust is still there. Uncovered rubble spreads with the wind wherever it is.", de: "Eine weiter entfernte Halde trifft weniger Menschen, aber der Staub bleibt. Offener Schutt verbreitet sich mit dem Wind, wo immer er liegt." }
        }
      },
      {
        text: { tr: "Yeniden Yapım Hızlansın, Toz Geçicidir", en: "Speed Up Rebuilding, Dust Is Temporary", de: "Schneller wiederaufbauen, Staub ist vorübergehend" },
        effects: { budget: +20, happiness: +5, cleanliness: -15 },
        outcome: {
          what: { tr: "Kamyonlar molozu hızla döktü, yeni konutlar daha erken yükseldi. Yaz boyunca döküm alanının çevresinde toz bulutu eksik olmadı.", en: "Trucks dumped the rubble quickly and new housing went up sooner. All summer a dust cloud hung around the dumping site.", de: "Lkw kippten den Schutt rasch ab, neue Wohnungen entstanden schneller. Den ganzen Sommer hing eine Staubwolke über der Deponie." },
          why: { tr: "Toz geçici görünür ama yıkım ve taşıma bitene kadar, yani yıllarca kalkar. Açıkta bekleyen yığın da her rüzgârda yeniden tozar.", en: "The dust seems temporary, but it keeps rising for as long as the demolition and hauling go on, which means years. An uncovered pile adds more with every wind.", de: "Der Staub wirkt vorübergehend, steigt aber auf, solange abgerissen und gefahren wird, also jahrelang. Eine offene Halde staubt bei jedem Wind aufs Neue." }
        }
      }
    ]
  },
  {
    id: 'southeastern-dicle-sewage',
    regionId: 'southeastern',
    title: { tr: "Dicle'de Beyaz Köpük", en: "White Foam on the Tigris", de: "Weißer Schaum auf dem Tigris" },
    description: { tr: "Diyarbakır'ın atık suyu yeterince arıtılmadan Dicle'ye karışıyor. Bismil'de köprü çevresi beyaz köpükle kaplandı; bir zamanlar 40'tan fazla balık türü olan nehirde artık on tür bile zor bulunuyor.", en: "Diyarbakır's wastewater reaches the Tigris without enough treatment. Around the bridge at Bismil the river is covered in white foam; a river that once held more than 40 fish species now barely has ten.", de: "Diyarbakırs Abwasser gelangt nur unzureichend geklärt in den Tigris. An der Brücke von Bismil ist der Fluss mit weißem Schaum bedeckt; wo einst über 40 Fischarten lebten, findet man kaum noch zehn." },
    location: { provinces: ['Diyarbakır', 'Batman'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "CNN Türk: Dicle Nehri'ndeki beyaz köpük için inceleme", url: 'https://cnnturk.com/turkiye/galeri/dicle-nehrindeki-beyaz-kopuk-icin-inceleme-2167473', status: 'partly-verified' },
      { label: "Dicle Üniversitesi: Diyarbakır atık sularında toksik elementler", url: 'https://acikerisim.dicle.edu.tr/items/97513ef2-4b79-4725-9579-823d05f08908/full', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Merkez Arıtmaya Biyolojik Kademe Ekle", en: "Add Biological Treatment to the Main Plant", de: "Biologische Stufe im Hauptklärwerk" },
        effects: { budget: -140, happiness: +2, cleanliness: +20 },
        outcome: {
          what: { tr: "Arıtmanın biyolojik kademesi iki yılda tamamlandı. Su faturalarına arıtma bedeli eklendi, köpük Bismil'de azaldı.", en: "The biological stage was finished in two years. A treatment charge was added to water bills, and the foam at Bismil decreased.", de: "Die biologische Stufe war nach zwei Jahren fertig. Die Wasserrechnung bekam einen Klärzuschlag, der Schaum bei Bismil nahm ab." },
          why: { tr: "Mekanik arıtma yalnız iri parçayı tutar; çözünmüş kiri ve deterjanı biyolojik kademe giderir. Büyük bir şehrin atığı, onu taşıyan nehrin bütün aşağısını belirler.", en: "Mechanical treatment only catches the coarse material; the biological stage removes dissolved dirt and detergent. A big city's waste shapes the whole river below it.", de: "Mechanische Reinigung hält nur Grobes zurück; gelösten Schmutz und Waschmittel entfernt erst die biologische Stufe. Das Abwasser einer Großstadt prägt den ganzen Fluss unterhalb." }
        }
      },
      {
        text: { tr: "Köylere ve İlçelere Küçük Arıtmalar", en: "Small Treatment Plants for Villages and Towns", de: "Kleine Kläranlagen für Dörfer und Orte" },
        effects: { budget: -70, happiness: +8, cleanliness: +8 },
        outcome: {
          what: { tr: "Nehir boyunca ilçelere paket arıtma kuruldu. Yerel dereler temizlendi, merkezden gelen yük aynı kaldı.", en: "Packaged treatment units went into the towns along the river. Local streams cleaned up; the load from the city stayed the same.", de: "Entlang des Flusses bekamen die Orte Kompaktkläranlagen. Die lokalen Bäche wurden sauberer, die Last aus der Stadt blieb." },
          why: { tr: "Arıtması hiç olmayan yerlere arıtma getirmek adildir ve hızlıdır. Ama nehrin en büyük yükü en büyük şehirden gelir.", en: "Bringing treatment to places that have none is fair and fast. But the river's biggest load comes from the biggest city.", de: "Orten ohne Klärung eine Anlage zu geben ist gerecht und schnell. Die größte Last des Flusses kommt aber aus der größten Stadt." }
        }
      },
      {
        text: { tr: "Önce Piknik Çöpünü Topla", en: "Clean Up the Picnic Litter First", de: "Zuerst den Picknickmüll einsammeln" },
        effects: { budget: -10, happiness: +5, cleanliness: -8 },
        outcome: {
          what: { tr: "Hevsel Bahçeleri çevresinde temizlik kampanyası yapıldı, kıyı temizlendi. Köprünün altındaki köpük yine geldi.", en: "A clean-up campaign ran around the Hevsel Gardens and the bank was cleared. The foam under the bridge came back again.", de: "Rund um die Hevsel-Gärten lief eine Aufräumaktion, das Ufer wurde sauber. Der Schaum unter der Brücke kam wieder." },
          why: { tr: "Görünen çöpü toplamak kolaydır ve kamuoyunu memnun eder. Nehri öldüren ise görünmeyen, arıtılmamış sudur.", en: "Collecting visible litter is easy and pleases the public. What kills the river is the untreated water nobody sees.", de: "Sichtbaren Müll einzusammeln ist leicht und gefällt der Öffentlichkeit. Was den Fluss tötet, ist das ungeklärte Wasser, das niemand sieht." }
        }
      }
    ]
  },
  {
    id: 'southeastern-gaziantep-air',
    regionId: 'southeastern',
    seasons: [3],
    title: { tr: "Gaziantep'in Kış Havası", en: "Gaziantep's Winter Air", de: "Gaziantep im Winter" },
    description: { tr: "Gaziantep, havası en kirli on il arasında. Kışın evlerin bacasıyla sanayinin bacası aynı anda tütüyor; rüzgârsız günlerde duman şehrin üstünde kalıyor.", en: "Gaziantep is among the ten provinces with the dirtiest air. In winter the chimneys of homes and factories smoke at the same time, and on windless days it all stays over the city.", de: "Gaziantep gehört zu den zehn Provinzen mit der schmutzigsten Luft. Im Winter rauchen die Schornsteine von Häusern und Fabriken zugleich, und an windstillen Tagen bleibt alles über der Stadt." },
    location: { provinces: ['Gaziantep'] },
    tags: { pollution: ['air'] },
    sources: [
      { label: "Diken: Türkiye'de 10 kişiden dokuzu kirli hava soluyor (Kara Rapor)", url: 'https://www.diken.com.tr/?p=1477764', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Fabrika Bacalarına Filtre Şartı Koy", en: "Require Filters on Factory Stacks", de: "Filter für Fabrikschornsteine vorschreiben" },
        effects: { budget: -30, happiness: -6, cleanliness: +12 },
        outcome: {
          what: { tr: "Bacalara filtre ve ölçüm cihazı takıldı, takmayan iki fabrika durduruldu. Sanayi odası siparişlerin geciktiğini söyledi.", en: "Stacks got filters and meters, and two factories that refused were shut down. The chamber of industry said orders were running late.", de: "Die Schornsteine bekamen Filter und Messgeräte, zwei Fabriken ohne wurden stillgelegt. Die Industriekammer klagte über verspätete Aufträge." },
          why: { tr: "Filtre tozu bacadan çıkmadan tutar, şehre yayılmış tozu ise kimse toplayamaz. Ama evlerin sobası yanmaya devam ettiği için kış dumanı tamamen kalkmaz.", en: "A filter holds the dust back before it leaves the stack; once it is over the city, nobody can collect it. But homes still burn their stoves, so the winter smoke does not go away entirely.", de: "Ein Filter hält den Staub zurück, bevor er den Schornstein verlässt; über der Stadt sammelt ihn niemand mehr ein. Doch die Öfen in den Häusern brennen weiter, deshalb verschwindet der Winterrauch nicht ganz." }
        }
      },
      {
        text: { tr: "Eski Mahallelerde Isı Yalıtımı Kampanyası", en: "Insulation Drive in Old Neighbourhoods", de: "Dämmkampagne in alten Vierteln" },
        effects: { budget: -90, happiness: +10, cleanliness: +8 },
        outcome: {
          what: { tr: "Binlerce eve çatı ve dış cephe yalıtımı yapıldı. Aynı sıcaklık için daha az yakıt yandı, faturalar düştü.", en: "Thousands of homes got roof and wall insulation. Less fuel was burned for the same warmth, and bills went down.", de: "Tausende Häuser bekamen Dach- und Fassadendämmung. Für dieselbe Wärme wurde weniger verbrannt, die Rechnungen sanken." },
          why: { tr: "Yakılmayan yakıt hem havayı hem cebi korur. Yalıtım, ısınmadan gelen kirliliği kaynağında azaltır.", en: "Fuel that is not burned protects both the air and people's pockets. Insulation cuts heating pollution at its source.", de: "Nicht verbrannter Brennstoff schont Luft und Geldbeutel. Dämmung senkt die Heizungsemissionen an der Quelle." }
        }
      },
      {
        text: { tr: "Sanayi Yavaşlamasın", en: "Don't Slow Industry Down", de: "Industrie nicht bremsen" },
        effects: { budget: +40, happiness: +2, cleanliness: -15 },
        outcome: {
          what: { tr: "Üretim tam hızda sürdü. Ocak ayında şehir günlerce sis ve dumanın altında kaldı.", en: "Production went on at full speed. In January the city spent days under smog.", de: "Die Produktion lief auf Hochtouren. Im Januar lag die Stadt tagelang unter Smog." },
          why: { tr: "Hava kirliliği ekonomik büyümenin hesabına yazılmaz, sağlık harcamasına yazılır.", en: "Air pollution is not booked against economic growth; it is booked against health spending.", de: "Luftverschmutzung wird nicht dem Wirtschaftswachstum zugerechnet, sondern den Gesundheitsausgaben." }
        }
      }
    ]
  },
  // ---------------------------------------------------------------------------
  // United Kingdom: sourced regional crises, three per region.
  // ---------------------------------------------------------------------------
  {
    id: 'scotland-rosebank-oil',
    regionId: 'scotland',
    title: { tr: "Rosebank Petrol Sahası", en: "The Rosebank Oil Field", de: "Das Ölfeld Rosebank" },
    description: { tr: "Shetland'ın batısındaki Rosebank sahasının onayı mahkemede bozuldu: değerlendirme, çıkan petrolün yakılınca salacağı karbonu hesaba katmamıştı. Şirketler yeniden başvurdu; Aberdeen'deki işçiler işlerini, iklim grupları hedefleri soruyor.", en: "Consent for the Rosebank field west of Shetland was quashed in court: the assessment ignored the carbon released when the oil is burned. The companies have reapplied; workers in Aberdeen ask about their jobs, climate groups about the targets.", de: "Die Genehmigung für das Feld Rosebank westlich von Shetland wurde gerichtlich aufgehoben: Die Prüfung ließ außer Acht, wie viel CO₂ beim Verbrennen des Öls entsteht. Die Firmen haben neu beantragt; Arbeiter in Aberdeen fragen nach ihren Jobs, Klimagruppen nach den Zielen." },
    location: { provinces: ['Aberdeen', 'Aberdeenshire'] },
    tags: { pollution: ['energy', 'marine'] },
    sources: [
      { label: "Greenpeace UK: Rosebank and Jackdaw ruled unlawful, consents quashed", url: 'https://www.greenpeace.org.uk/news/historic-win-for-climate-campaigners-as-rosebank-and-jackdaw-ruled-unlawful-and-consents-are-quashed/', status: 'partly-verified' },
      { label: "Wikipedia: Rosebank oil and gas field", url: 'https://en.wikipedia.org/wiki/Rosebank_oil_and_gas_field', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Onay Verme, İşçileri Rüzgâr Sahalarına Yönlendir", en: "Refuse Consent, Retrain Workers for Offshore Wind", de: "Keine Genehmigung, Arbeiter für Offshore-Wind umschulen" },
        effects: { budget: -70, happiness: -8, cleanliness: +15 },
        outcome: {
          what: { tr: "Saha açılmadı. Açık deniz rüzgârı için eğitim programı başladı, ama boşta kalan her işçiye hemen iş çıkmadı.", en: "The field did not open. A training programme for offshore wind began, but not every idle worker found a job straight away.", de: "Das Feld wurde nicht erschlossen. Ein Schulungsprogramm für Offshore-Wind begann, doch nicht jeder Arbeiter fand sofort eine Stelle." },
          why: { tr: "Bir petrol sahasının asıl salımı platformda değil, petrolün yakıldığı yerdedir. Mahkeme bu yüzden değerlendirmenin o salımı da saymasını istedi.", en: "Most of an oil field's emissions happen not on the platform but where the oil is burned. That is why the court required the assessment to count them too.", de: "Die meisten Emissionen eines Ölfelds entstehen nicht auf der Plattform, sondern dort, wo das Öl verbrannt wird. Deshalb verlangte das Gericht, auch diese mitzurechnen." }
        }
      },
      {
        text: { tr: "Onay Ver, Gelirin Bir Kısmını Geçiş Fonuna Ayır", en: "Approve It, Put Part of the Revenue in a Transition Fund", de: "Genehmigen, Teil der Einnahmen in einen Übergangsfonds" },
        dirty: false, // allowed only under strict terms
        effects: { budget: +60, happiness: +6, cleanliness: -8 },
        outcome: {
          what: { tr: "Sondaj başladı, vergi gelirinin bir kısmı kıyı kasabalarına ayrıldı. İklim grupları kararı yeniden mahkemeye taşıdı.", en: "Drilling began and part of the tax take went to coastal towns. Climate groups took the decision back to court.", de: "Die Bohrungen begannen, ein Teil der Steuereinnahmen ging an Küstenorte. Klimagruppen zogen erneut vor Gericht." },
          why: { tr: "Geçiş fonu işçinin geleceğini düşünür ama yakılacak petrolü azaltmaz. Kazanılan zaman, harcanan karbon bütçesiyle ödenir.", en: "A transition fund thinks about the workers' future but does not reduce the oil that will be burned. The time it buys is paid for out of the carbon budget.", de: "Ein Übergangsfonds denkt an die Zukunft der Arbeiter, verringert aber nicht das Öl, das verbrannt wird. Die gewonnene Zeit wird mit dem CO₂-Budget bezahlt." }
        }
      },
      {
        text: { tr: "Kuzey Denizi Sonuna Kadar Çıkarılsın", en: "Drill the North Sea to the Last Drop", de: "Die Nordsee bis zum letzten Tropfen fördern" },
        effects: { budget: +110, happiness: -4, cleanliness: -16 },
        outcome: {
          what: { tr: "Yeni lisanslar peş peşe verildi. Petrol dünya piyasasında satıldı, ülkenin enerji faturası pek değişmedi.", en: "New licences followed one after another. The oil was sold on the world market, and the country's energy bills barely changed.", de: "Neue Lizenzen folgten Schlag auf Schlag. Das Öl wurde auf dem Weltmarkt verkauft, die Energierechnungen im Land änderten sich kaum." },
          why: { tr: "Kuzey Denizi petrolü ülkede kalmaz, dünya fiyatıyla satılır. Yeni saha faturayı değil, şirket kârını ve salımı büyütür.", en: "North Sea oil does not stay at home; it sells at world prices. A new field grows company profits and emissions, not lower bills.", de: "Nordseeöl bleibt nicht im Land, es wird zu Weltmarktpreisen verkauft. Ein neues Feld steigert Gewinne und Emissionen, nicht niedrigere Rechnungen." }
        }
      }
    ]
  },
  {
    id: 'scotland-loch-lomond-resort',
    regionId: 'scotland',
    seasons: [1, 2],
    title: { tr: "Loch Lomond Kıyısına Tatil Köyü", en: "A Resort on Loch Lomond's Shore", de: "Ein Ferienresort am Loch Lomond" },
    description: { tr: "Balloch'ta göl kıyısındaki ormanlık alana 40 milyon sterlinlik bir tatil köyü isteniyordu. Milli park yönetimi taşkın riski ve ağaç kaybı yüzünden reddetti, 2026'da hükümet de aynısını yaptı. Yatırımcı iş ve turizm vaadiyle kapınızı yeniden çalıyor.", en: "A £40m resort was proposed for the wooded lakeshore at Balloch. The national park authority turned it down over flood risk and lost woodland, and in 2026 the government did the same. The developer is back at your door, promising jobs and tourists.", de: "In Balloch sollte am bewaldeten Seeufer ein Resort für 40 Millionen Pfund entstehen. Die Nationalparkverwaltung lehnte wegen Hochwasserrisiko und Waldverlust ab, 2026 auch die Regierung. Nun steht der Investor wieder vor Ihrer Tür und verspricht Jobs und Touristen." },
    location: { provinces: ['West Dunbartonshire'] },
    tags: { pollution: ['landuse', 'biodiversity', 'hazard'] },
    sources: [
      { label: "STV: Scottish Government rejects Flamingo Land plans for Loch Lomond", url: 'https://news.stv.tv/west-central/scottish-government-rejects-flamingo-land-plans-for-loch-lomond', status: 'partly-verified' },
      { label: "STV: Loch Lomond resort rejected by park authority", url: 'https://news.stv.tv/west-central/loch-lomond-flamingo-land-resort-rejected-by-park-authority', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Reddet, Kıyı Ormanını Koru", en: "Refuse It, Keep the Lakeshore Woods", de: "Ablehnen, den Uferwald erhalten" },
        effects: { budget: -10, happiness: -6, cleanliness: +12 },
        outcome: {
          what: { tr: "Proje reddedildi, yatırımcı mahkemeye gitti. Kasabada iş bekleyen gençler hayal kırıklığına uğradı.", en: "The project was refused and the developer went to court. Young people in town who had hoped for jobs were disappointed.", de: "Das Projekt wurde abgelehnt, der Investor zog vor Gericht. Junge Leute im Ort, die auf Arbeit gehofft hatten, waren enttäuscht." },
          why: { tr: "Taşkın riski olan kıyıya yapı koymak hem ormanı hem de yapının kendisini riske atar. Milli parkın amacı tam da böyle yerleri korumaktır.", en: "Building on a shore at risk of flooding endangers both the woods and the buildings themselves. A national park exists to protect exactly such places.", de: "Am hochwassergefährdeten Ufer zu bauen gefährdet den Wald und die Gebäude selbst. Ein Nationalpark ist genau dafür da, solche Orte zu schützen." }
        }
      },
      {
        text: { tr: "Küçült, Kasabanın Eski Binalarına Taşı", en: "Shrink It and Move It into the Town's Old Buildings", de: "Verkleinern, in alte Gebäude im Ort verlegen" },
        effects: { budget: -50, happiness: +6, cleanliness: +6 },
        outcome: {
          what: { tr: "Daha küçük bir otel, kasaba merkezindeki boş binalara yerleşti. Yatırımcı kârın düştüğünü söyledi ama kaldı.", en: "A smaller hotel moved into empty buildings in the town centre. The developer said profits were lower but stayed.", de: "Ein kleineres Hotel zog in leere Gebäude im Ortskern. Der Investor sprach von geringeren Gewinnen, blieb aber." },
          why: { tr: "Turizmin istediği şey gölün manzarasıdır, kıyıdaki her ağacın yerine bina değil. Var olan binayı kullanmak işi getirir, ormanı bırakır.", en: "What tourism wants is the view of the loch, not a building in place of every tree on the shore. Reusing existing buildings brings the jobs and leaves the woods.", de: "Der Tourismus will den Blick auf den See, nicht ein Gebäude anstelle jedes Uferbaums. Bestehende Gebäude zu nutzen bringt Jobs und lässt den Wald stehen." }
        }
      },
      {
        text: { tr: "Yatırımı Kaçırma, Onayla", en: "Don't Lose the Investment, Approve", de: "Die Investition nicht verlieren, genehmigen" },
        effects: { budget: +60, happiness: +3, cleanliness: -12 },
        outcome: {
          what: { tr: "Ağaçlar kesildi, kulübeler yükseldi. İlk sonbahar taşkınında otoparkı su bastı.", en: "The trees came down and the lodges went up. In the first autumn flood, water covered the car park.", de: "Die Bäume fielen, die Hütten entstanden. Beim ersten Herbsthochwasser stand der Parkplatz unter Wasser." },
          why: { tr: "Taşkın haritası yatırımcıya göre değişmez. Kıyıyı betonlamak suyun yayılacağı yeri daraltır.", en: "The flood map does not change for an investor. Paving the shore shrinks the space the water has to spread into.", de: "Die Hochwasserkarte ändert sich nicht für einen Investor. Das Ufer zu versiegeln nimmt dem Wasser den Raum, sich auszubreiten." }
        }
      }
    ]
  },
  {
    id: 'scotland-glasgow-lez',
    regionId: 'scotland',
    title: { tr: "Glasgow'da Düşük Emisyon Bölgesi", en: "Glasgow's Low Emission Zone", de: "Glasgows Umweltzone" },
    description: { tr: "Glasgow şehir merkezine eski dizel araçlar artık giremiyor. İlk ölçümler azot dioksitin düştüğünü gösteriyor; esnaf müşteri kaybettiğini, eski araba sahibi işçiler cezayı ödeyemediğini söylüyor.", en: "Older diesel vehicles can no longer enter central Glasgow. Early measurements show nitrogen dioxide falling; shopkeepers say they are losing customers, and workers with old cars say they cannot afford the fines.", de: "Ältere Dieselfahrzeuge dürfen nicht mehr ins Zentrum von Glasgow. Erste Messungen zeigen sinkendes Stickstoffdioxid; Händler klagen über weniger Kunden, Arbeiter mit alten Autos über die Bußgelder." },
    location: { provinces: ['Glasgow'] },
    tags: { pollution: ['air'] },
    sources: [
      { label: "University of Glasgow: Glasgow's Low Emission Zone is improving air quality", url: 'https://www.gla.ac.uk/news/archiveofnews/2024/september/headline_1111803_en.html', status: 'partly-verified' },
      { label: "STV: Glasgow hits air pollution target for first time as LEZ cuts emissions", url: 'https://news.stv.tv/west-central/glasgow-hits-air-pollution-target-for-first-time-as-lez-cuts-emissions', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Bölgeyi Koru, Araç Değişimine Hibe Ver", en: "Keep the Zone, Fund Vehicle Swaps", de: "Zone behalten, Fahrzeugtausch fördern" },
        effects: { budget: -80, happiness: +4, cleanliness: +12 },
        outcome: {
          what: { tr: "Düşük gelirli sürücülere eski aracı hurdaya ayırma ve otobüs kartı desteği verildi. Bölge kaldı, öfke biraz azaldı.", en: "Low-income drivers got help to scrap old vehicles and a bus pass. The zone stayed, and the anger eased a little.", de: "Fahrer mit geringem Einkommen bekamen Hilfe beim Verschrotten und ein Busticket. Die Zone blieb, der Ärger ließ etwas nach." },
          why: { tr: "Kirli havanın bedelini en çok şehir merkezinde yaşayanlar öder, cezanın bedelini ise eski arabası olanlar. Hibe iki yükü de hafifletir.", en: "The people who pay most for dirty air are those living in the centre; the people who pay the fines are those with old cars. Grants ease both.", de: "Die schmutzige Luft bezahlen vor allem die Bewohner der Innenstadt, die Bußgelder die Besitzer alter Autos. Förderung entlastet beide." }
        }
      },
      {
        text: { tr: "Bölgeyi Genişlet, Muafiyetleri Kaldır", en: "Expand the Zone, End the Exemptions", de: "Zone ausweiten, Ausnahmen streichen" },
        effects: { budget: +20, happiness: -10, cleanliness: +15 },
        outcome: {
          what: { tr: "Taksiler ve bölge sakinleri de kurala dahil oldu, sınır genişledi. Taksi şoförleri belediye önünde korna çaldı.", en: "Taxis and residents were brought under the rule and the boundary grew. Taxi drivers honked outside the city chambers.", de: "Taxis und Anwohner fielen nun unter die Regel, die Grenze wuchs. Taxifahrer hupten vor dem Rathaus." },
          why: { tr: "Muafiyetler kirliliğin bir kısmını bölgenin içinde tutar. Ama kuralı birden sertleştirmek, değişime zaman tanımadan cezalandırır.", en: "Exemptions keep part of the pollution inside the zone. But tightening the rule all at once punishes people before giving them time to change.", de: "Ausnahmen halten einen Teil der Verschmutzung in der Zone. Doch die Regel auf einmal zu verschärfen, bestraft, bevor Zeit zum Umstieg bleibt." }
        }
      },
      {
        text: { tr: "Esnafı Dinle, Bölgeyi Askıya Al", en: "Listen to the Shops, Suspend the Zone", de: "Auf die Händler hören, Zone aussetzen" },
        effects: { budget: -10, happiness: +8, cleanliness: -12 },
        outcome: {
          what: { tr: "Eski araçlar merkeze geri döndü. Hope Street'teki ölçüm yeniden yasal sınıra yaklaştı.", en: "Old vehicles came back into the centre. The reading on Hope Street crept back towards the legal limit.", de: "Alte Fahrzeuge kehrten ins Zentrum zurück. Der Messwert in der Hope Street näherte sich wieder dem Grenzwert." },
          why: { tr: "Bölgenin etkisi kapıdan giren araç kadardır. Kuralı kaldırınca kazanılan hava da aynı kapıdan çıkar.", en: "The zone works only as far as it keeps vehicles out. Lift the rule and the cleaner air leaves through the same gate.", de: "Die Zone wirkt nur, solange sie Fahrzeuge fernhält. Fällt die Regel, geht die bessere Luft durch dasselbe Tor wieder hinaus." }
        }
      }
    ]
  },
  {
    id: 'ne-cumbria-coal-mine',
    regionId: 'northern-england',
    title: { tr: "Whitehaven Kömür Madeni", en: "The Whitehaven Coal Mine", de: "Die Kohlemine von Whitehaven" },
    description: { tr: "Cumbria'da İrlanda Denizi'nin altından koklaşabilir kömür çıkaracak madenin izni Yüksek Mahkeme'de bozuldu, şirket de başvurusunu geri çekti. Whitehaven yüzlerce iş bekliyordu; şimdi ya yeni bir başvuru aranacak ya da başka bir iş.", en: "Permission for a mine to dig coking coal from under the Irish Sea in Cumbria was quashed by the High Court, and the company withdrew its application. Whitehaven had been waiting for hundreds of jobs; now it needs either a new application or another kind of work.", de: "Die Genehmigung für eine Mine, die in Cumbria Kokskohle unter der Irischen See abbauen sollte, wurde vom High Court aufgehoben, und die Firma zog ihren Antrag zurück. Whitehaven hatte auf Hunderte Jobs gehofft; nun braucht es einen neuen Antrag oder andere Arbeit." },
    location: { provinces: ['Cumbria'] },
    tags: { pollution: ['energy', 'air'] },
    sources: [
      { label: "Place North West: West Cumbria Mining withdraws application (2025)", url: 'https://www.placenorthwest.co.uk/west-cumbria-mining-withdraws-application/', status: 'partly-verified' },
      { label: "Landmark Chambers: High Court quashes Whitehaven coal mine permission", url: 'https://landmarkchambers.co.uk/news-and-cases/high-court-quashes-whitehaven-coal-mine-permission', status: 'partly-verified' },
      { label: "Wikipedia: Woodhouse Colliery", url: 'https://en.wikipedia.org/wiki/Woodhouse_Colliery', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Madenden Vazgeç, Yeşil Çelik Yatırımı Çek", en: "Give Up the Mine, Attract Green Steel", de: "Mine aufgeben, grünen Stahl anwerben" },
        effects: { budget: -90, happiness: +4, cleanliness: +14 },
        outcome: {
          what: { tr: "Maden rafa kalktı, bölgeye hidrojenle çalışan bir tesis için teşvik açıldı. İlk işler madenin vaat ettiğinden geç geldi.", en: "The mine was shelved and incentives were offered for a hydrogen-based plant. The first jobs came later than the mine had promised.", de: "Die Mine wurde verworfen, für ein Werk mit Wasserstoff gab es Förderung. Die ersten Jobs kamen später, als die Mine versprochen hatte." },
          why: { tr: "Koklaşabilir kömürün talebi çelik üretimi elektrikli fırınlara geçtikçe düşüyor. Geleceği olmayan bir madenin işi de kalıcı değildir.", en: "Demand for coking coal is falling as steelmaking moves to electric furnaces. Jobs at a mine without a future are not lasting jobs.", de: "Die Nachfrage nach Kokskohle sinkt, weil die Stahlerzeugung auf Elektroöfen umsteigt. Jobs in einer Mine ohne Zukunft sind keine dauerhaften Jobs." }
        }
      },
      {
        text: { tr: "Yeni Bir Başvuru Çağır, Madeni Aç", en: "Invite a New Application, Open the Mine", de: "Neuen Antrag einholen, Mine öffnen" },
        effects: { budget: +60, happiness: +6, cleanliness: -15 },
        outcome: {
          what: { tr: "Yeni bir şirket başvurdu ve izin aldı. Whitehaven'da işe alım başladı; kömürün çoğunun yurt dışındaki çelik fabrikalarına gideceği açıklandı.", en: "A new company applied and got permission. Hiring began in Whitehaven; most of the coal was due to go to steelworks abroad.", de: "Eine neue Firma stellte einen Antrag und bekam die Genehmigung. In Whitehaven begann die Einstellung; der Großteil der Kohle sollte an Stahlwerke im Ausland gehen." },
          why: { tr: "Mahkeme, kömürün yakılmasının madenin kaçınılmaz sonucu olduğunu söyledi. Salım yurt dışında olsa da atmosfer aynıdır.", en: "The court said burning the coal is an inevitable consequence of mining it. The emissions may happen abroad, but it is the same atmosphere.", de: "Das Gericht stellte fest, dass das Verbrennen der Kohle eine unvermeidliche Folge des Abbaus ist. Die Emissionen mögen im Ausland entstehen, die Atmosphäre ist dieselbe." }
        }
      },
      {
        text: { tr: "Kıyı Kasabasına Doğrudan İş Programı", en: "A Direct Jobs Programme for the Coast", de: "Ein direktes Jobprogramm für die Küste" },
        effects: { budget: -60, happiness: +8, cleanliness: +2 },
        outcome: {
          what: { tr: "Sellafield'in söküm işleri ve liman yenilemesi için yerel işe alım kotası kondu. Madenin yeri boş kaldı.", en: "Local hiring quotas were set for Sellafield's decommissioning work and port renewal. The mine site stayed empty.", de: "Für den Rückbau in Sellafield und die Hafenerneuerung gab es Quoten für lokale Einstellungen. Das Minengelände blieb leer." },
          why: { tr: "Kasabanın asıl ihtiyacı kömür değil, iştir. İşi başka yoldan sağlamak madenin gerekçesini zayıflatır ama soruyu kapatmaz.", en: "What the town really needs is work, not coal. Providing work another way weakens the case for the mine but does not settle the question.", de: "Was die Stadt wirklich braucht, ist Arbeit, nicht Kohle. Arbeit auf anderem Weg schwächt das Argument für die Mine, beantwortet die Frage aber nicht." }
        }
      }
    ]
  },
  {
    id: 'ne-windermere-sewage',
    regionId: 'northern-england',
    seasons: [1, 2],
    title: { tr: "Windermere'e Atık Su", en: "Sewage in Windermere", de: "Abwasser im Windermere" },
    description: { tr: "İngiltere'nin en büyük gölü Windermere'e taşma noktalarından yılda binlerce saat arıtılmamış atık su akıyor. Yazın yeşil yosun yüzeyi kaplıyor; su şirketi kayıtların doğru olduğunu söylüyor, kampanyacılar sayıların eksik bildirildiğini.", en: "Untreated sewage flows into Windermere, England's largest lake, for thousands of hours a year from overflow points. In summer green algae covers the surface; the water company says its records are accurate, campaigners say spills were under-reported.", de: "In den Windermere, Englands größten See, fließt aus Überläufen jedes Jahr Tausende Stunden ungeklärtes Abwasser. Im Sommer bedecken Grünalgen die Oberfläche; der Wasserversorger nennt seine Daten korrekt, Aktivisten sprechen von zu wenig gemeldeten Einleitungen." },
    location: { provinces: ['Cumbria'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "Environment Agency blog: coverage of investigation at Lake Windermere", url: 'https://environmentagency.blog.gov.uk/2024/10/17/coverage-of-environment-agency-investigation-at-lake-windermere', status: 'partly-verified' },
      { label: "Irish News (PA): United Utilities accused of illegally dumping sewage into Windermere for years", url: 'https://www.irishnews.com/news/uk/united-utilities-accused-of-illegally-dumping-sewage-into-windermere-for-years-HOXJI5FCC5PULKR2ITXK74XLNM/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Taşma Noktalarına Depolama Tankı, Bedel Şirkete", en: "Storm Tanks at Overflows, Paid by the Company", de: "Speicherbecken an Überläufen, die Firma zahlt" },
        effects: { budget: -40, happiness: -4, cleanliness: +16 },
        outcome: {
          what: { tr: "Şirkete taşma noktalarına büyük tanklar yapma zorunluluğu getirildi; maliyetin bir kısmı faturalara yansıdı. Yağmurlu günlerde göle akan su azaldı.", en: "The company was ordered to build large tanks at the overflows; part of the cost reached customers' bills. On rainy days less sewage reached the lake.", de: "Die Firma musste große Becken an den Überläufen bauen; ein Teil der Kosten landete auf den Rechnungen. An Regentagen floss weniger Abwasser in den See." },
          why: { tr: "Taşma noktası yağmurla dolan kanalizasyonun emniyet supabıdır. Depo olmayınca her sağanak, arıtılmamış suyu göle gönderir.", en: "An overflow is the safety valve of a sewer that fills with rain. Without storage, every downpour sends untreated sewage into the lake.", de: "Ein Überlauf ist das Sicherheitsventil eines Kanals, der sich mit Regen füllt. Ohne Speicher schickt jeder Wolkenbruch ungeklärtes Abwasser in den See." }
        }
      },
      {
        text: { tr: "Bağımsız Ölçüm ve Gerçek Zamanlı Uyarı", en: "Independent Monitoring and Live Alerts", de: "Unabhängige Messung und Live-Warnungen" },
        effects: { budget: -30, happiness: +6, cleanliness: +5 },
        outcome: {
          what: { tr: "Her taşma noktasına sensör kondu, yüzücüler telefonla uyarı almaya başladı. Atık su akmaya devam etti, ama artık herkes ne zaman aktığını biliyor.", en: "Sensors went onto every overflow and swimmers began getting alerts on their phones. Sewage kept flowing, but now everyone knows when.", de: "An jedem Überlauf kamen Sensoren, Schwimmer erhielten Warnungen aufs Handy. Das Abwasser floss weiter, doch nun wusste jeder, wann." },
          why: { tr: "Ölçmek, saklanan sorunu görünür yapar ve sonraki yaptırımın kanıtını toplar. Ama gölü temizleyen ölçüm değil, altyapıdır.", en: "Measuring makes a hidden problem visible and gathers the evidence for later enforcement. But it is infrastructure, not measurement, that cleans a lake.", de: "Messen macht ein verborgenes Problem sichtbar und sammelt Belege für spätere Durchsetzung. Doch einen See reinigt Infrastruktur, nicht Messung." }
        }
      },
      {
        text: { tr: "Faturaları Artırma, Mevcut Planı Bekle", en: "Don't Raise Bills, Wait for the Existing Plan", de: "Rechnungen nicht erhöhen, bestehenden Plan abwarten" },
        effects: { budget: +10, happiness: +3, cleanliness: -12 },
        outcome: {
          what: { tr: "Şirketin on yıllık yatırım planı olduğu gibi kaldı. Ağustosta gölün kuzeyinde zehirli yosun uyarısı verildi.", en: "The company's ten-year plan stayed as it was. In August a toxic algae warning went up at the north of the lake.", de: "Der Zehnjahresplan der Firma blieb, wie er war. Im August gab es im Norden des Sees eine Warnung vor giftigen Algen." },
          why: { tr: "Atık sudaki fosfor yosunun gübresidir. Göl her yaz o gübreyle beslendikçe sorun büyür.", en: "The phosphorus in sewage is fertiliser for algae. Each summer the lake is fed with it, the problem grows.", de: "Der Phosphor im Abwasser ist Dünger für Algen. Jeden Sommer, in dem der See damit gefüttert wird, wächst das Problem." }
        }
      }
    ]
  },
  {
    id: 'ne-drax-biomass',
    regionId: 'northern-england',
    title: { tr: "Drax'ın Yaktığı Ormanlar", en: "The Forests Drax Burns", de: "Die Wälder, die Drax verbrennt" },
    description: { tr: "North Yorkshire'daki Drax santrali kömürden odun peletine geçti ve milyarlarca sterlin yenilenebilir enerji desteği aldı. Bir araştırma, peletlerin bir kısmının Kanada'daki yaşlı ormanlardan geldiğini öne sürdü; şirket bunu reddediyor. 2027'den 2031'e kadar sürecek yeni ve daha küçük bir destek anlaşması imzalandı.", en: "The Drax plant in North Yorkshire switched from coal to wood pellets and received billions of pounds in renewable subsidies. An investigation said some of the pellets came from old-growth forests in Canada; the company disputes this. A new, smaller subsidy deal has been signed for 2027 to 2031.", de: "Das Kraftwerk Drax in North Yorkshire stieg von Kohle auf Holzpellets um und erhielt Milliarden Pfund an Ökostromförderung. Laut einer Recherche stammt ein Teil der Pellets aus alten Wäldern in Kanada; die Firma bestreitet das. Für 2027 bis 2031 ist eine neue, kleinere Förderung vereinbart." },
    location: { provinces: ['North Yorkshire'] },
    tags: { pollution: ['energy', 'biodiversity', 'air'] },
    sources: [
      { label: "Drax: government support for low-carbon dispatchable generation from 2027", url: 'https://www.drax.com/?p=18961', status: 'partly-verified' },
      { label: "BBC: Drax, UK power station owner cuts down primary forests in Canada", url: 'https://www.bbc.co.uk/news/science-environment-63089348', status: 'partly-verified' },
      { label: "Drax response to BBC Panorama programme on Canadian forestry", url: 'https://www.drax.com/?p=15988', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Desteği Yalnız Atık Odun ve Talaşa Ver", en: "Subsidise Only Sawmill Waste and Residues", de: "Nur Sägereste und Abfallholz fördern" },
        effects: { budget: -40, happiness: -4, cleanliness: +12 },
        outcome: {
          what: { tr: "Yaşlı ormandan gelen her pelet destek dışında kaldı, tedarik zinciri denetime açıldı. Santral daha az saat çalıştı.", en: "Any pellet from old-growth forest lost its subsidy and the supply chain was opened to audit. The plant ran fewer hours.", de: "Pellets aus Altwäldern verloren die Förderung, die Lieferkette wurde prüfbar. Das Kraftwerk lief weniger Stunden." },
          why: { tr: "Kesilen ağacın yerine dikilen fidan, salınan karbonu ancak on yıllar içinde geri toplar. Zaten atılacak talaşı yakmak ise ormana dokunmaz.", en: "A sapling planted in place of a felled tree takes decades to recapture the carbon. Burning sawdust that would be thrown away anyway does not touch the forest.", de: "Ein Setzling braucht Jahrzehnte, um das CO₂ eines gefällten Baumes zurückzuholen. Sägemehl zu verbrennen, das ohnehin weggeworfen würde, rührt den Wald nicht an." }
        }
      },
      {
        text: { tr: "2031 Sonrası İçin Karbon Yakalama Şartı Koy", en: "After 2031, Only with Carbon Capture", de: "Nach 2031 nur mit CO₂-Abscheidung" },
        effects: { budget: -110, happiness: +6, cleanliness: +6 },
        outcome: {
          what: { tr: "Santrale 2031 sonrası için söz verildi; karşılığında bir ünitede karbon yakalama kurulacak. İşler korundu, maliyet faturalara yansıdı.", en: "The plant was promised support beyond 2031; in return one unit will be fitted with carbon capture. Jobs were kept, and the cost reached the bills.", de: "Dem Kraftwerk wurde Förderung über 2031 hinaus zugesagt; dafür wird ein Block mit CO₂-Abscheidung ausgerüstet. Die Jobs blieben, die Kosten landeten auf den Rechnungen." },
          why: { tr: "Karbon yakalama işe yararsa biyokütle salımı azaltabilir. Ama teknoloji büyük ölçekte henüz kanıtlanmadı; bedel ise bugünden ödeniyor.", en: "If carbon capture works, biomass could reduce emissions. But the technology is not yet proven at scale, and the cost is paid from today.", de: "Funktioniert die Abscheidung, könnte Biomasse Emissionen senken. Doch die Technik ist im großen Maßstab nicht erprobt, und die Kosten fallen schon heute an." }
        }
      },
      {
        text: { tr: "Yenilenebilir Sayılıyor, Aynen Sürsün", en: "It Counts as Renewable, Keep Going", de: "Es zählt als erneuerbar, weiter so" },
        effects: { budget: -60, happiness: +4, cleanliness: -10 },
        outcome: {
          what: { tr: "Destek yeniden eski büyüklüğüne çıkarıldı. Kanada'dan yeni kesim fotoğrafları gazetelere düştü.", en: "The subsidy went back up to its old size. New logging photos from Canada reached the papers.", de: "Die Förderung stieg wieder auf die alte Höhe. Neue Fotos von Rodungen in Kanada erschienen in den Zeitungen." },
          why: { tr: "Bacada ölçülmeyen karbon kâğıt üzerinde sıfır görünür. Atmosfer ise hangi çizelgede sayıldığına bakmaz.", en: "Carbon not counted at the stack looks like zero on paper. The atmosphere does not care which spreadsheet it was counted in.", de: "CO₂, das am Schornstein nicht gezählt wird, sieht auf dem Papier wie null aus. Die Atmosphäre fragt nicht, in welcher Tabelle es gezählt wurde." }
        }
      }
    ]
  },
  {
    id: 'midlands-wye-poultry',
    regionId: 'midlands',
    seasons: [1, 2],
    title: { tr: "Wye Nehri ve Tavuk Çiftlikleri", en: "The River Wye and the Chicken Farms", de: "Der Wye und die Hühnerfarmen" },
    description: { tr: "Herefordshire'dan akan Wye Nehri'nde yazın yosun suyu yeşile boyuyor. Havzada milyonlarca tavuk yetiştiriliyor; gübrenin fosforu yağmurla nehre karışıyor. Çiftçiler bölgenin ekonomisinin bu tavuklara bağlı olduğunu söylüyor.", en: "In summer, algae turns the River Wye green as it flows through Herefordshire. Millions of chickens are raised in the catchment, and the phosphorus in their manure washes into the river with the rain. Farmers say the local economy depends on those birds.", de: "Im Sommer färben Algen den Wye in Herefordshire grün. Im Einzugsgebiet werden Millionen Hühner gehalten, der Phosphor ihres Mists gelangt mit dem Regen in den Fluss. Die Bauern sagen, die Wirtschaft der Region hänge an diesen Tieren." },
    location: { provinces: ['Herefordshire', 'Powys'] },
    tags: { pollution: ['water', 'soil', 'biodiversity'] },
    sources: [
      { label: "GOV.UK: Environment Agency boosts water quality monitoring on the River Wye", url: 'https://gov.uk/government/news/environment-agency-boosts-water-quality-monitoring-to-help-tackle-pollution-on-the-river-wye', status: 'partly-verified' },
      { label: "Leigh Day: River Wye, Lugg and Usk pollution claim", url: 'https://www.leighday.co.uk/news/river-wye/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Yeni Kümes İzinlerini Durdur, Gübreyi Havzadan Çıkar", en: "Pause New Sheds, Move Manure Out of the Catchment", de: "Keine neuen Ställe, Mist aus dem Einzugsgebiet bringen" },
        effects: { budget: -50, happiness: -8, cleanliness: +16 },
        outcome: {
          what: { tr: "Yeni kümeslere izin verilmedi, gübre biyogaz tesislerine taşınmaya başladı. Tavuk şirketi büyüme planlarını başka bölgeye kaydırdı.", en: "New sheds were refused and manure began going to biogas plants. The poultry company moved its growth plans to another region.", de: "Neue Ställe wurden abgelehnt, der Mist ging an Biogasanlagen. Der Geflügelkonzern verlegte seine Wachstumspläne in eine andere Region." },
          why: { tr: "Bir havzanın toprağı ancak belirli miktarda fosforu tutabilir. Fazlası her sağanakta nehre gider; kaynağı azaltmadan nehir iyileşmez.", en: "A catchment's soil can hold only so much phosphorus. The excess goes to the river with every downpour; the river cannot recover unless the source shrinks.", de: "Der Boden eines Einzugsgebiets kann nur begrenzt Phosphor binden. Der Überschuss landet bei jedem Regenguss im Fluss; ohne kleinere Quelle erholt sich der Fluss nicht." }
        }
      },
      {
        text: { tr: "Nehir Kenarına Tampon Şeritler ve Sulak Alanlar", en: "Buffer Strips and Wetlands Along the River", de: "Pufferstreifen und Feuchtgebiete am Fluss" },
        effects: { budget: -70, happiness: +6, cleanliness: +8 },
        outcome: {
          what: { tr: "Çiftçilere nehir kenarını ekmemeleri için ödeme yapıldı, küçük sulak alanlar açıldı. Akıntıdaki fosfor azaldı ama topraktaki birikim kaldı.", en: "Farmers were paid to leave riverbanks unploughed, and small wetlands were dug. Phosphorus in the runoff fell, but the build-up in the soil remained.", de: "Bauern wurden dafür bezahlt, Uferstreifen nicht zu bewirtschaften, kleine Feuchtgebiete wurden angelegt. Der Phosphor im Abfluss sank, der Vorrat im Boden blieb." },
          why: { tr: "Tampon şerit, tarladan kaçan suyu nehre varmadan süzer. Ama topraktaki fazla fosfor yıllarca sızmaya devam eder.", en: "A buffer strip filters water running off a field before it reaches the river. But surplus phosphorus in the soil keeps leaking out for years.", de: "Ein Pufferstreifen filtert das abfließende Wasser, bevor es den Fluss erreicht. Doch überschüssiger Phosphor im Boden sickert noch jahrelang nach." }
        }
      },
      {
        text: { tr: "Çiftçiliğe Dokunma, Gönüllü Rehber Yeter", en: "Leave Farming Alone, Voluntary Guidance Is Enough", de: "Die Landwirtschaft in Ruhe lassen, freiwillige Leitlinien reichen" },
        effects: { budget: +10, happiness: +4, cleanliness: -14 },
        outcome: {
          what: { tr: "Gönüllü rehbere az çiftlik katıldı. Yaz sonunda nehrin bir bölümünde somon görülmedi.", en: "Few farms signed up to the voluntary guidance. By late summer no salmon were seen in one stretch of the river.", de: "Nur wenige Höfe machten bei den freiwilligen Leitlinien mit. Ende des Sommers war in einem Flussabschnitt kein Lachs mehr zu sehen." },
          why: { tr: "Gönüllü kural, uymayanı ödüllendirir: maliyete katlanan çiftçi, katlanmayanla aynı fiyattan satar.", en: "A voluntary rule rewards whoever ignores it: the farmer who pays the cost sells at the same price as the one who doesn't.", de: "Eine freiwillige Regel belohnt den, der sie ignoriert: Wer die Kosten trägt, verkauft zum selben Preis wie der, der es nicht tut." }
        }
      }
    ]
  },
  {
    id: 'midlands-birmingham-caz',
    regionId: 'midlands',
    title: { tr: "Birmingham'ın Temiz Hava Bölgesi", en: "Birmingham's Clean Air Zone", de: "Birminghams Umweltzone" },
    description: { tr: "Birmingham'da şehir merkezine giren kirli araçlar günlük ücret ödüyor. Azot dioksit 2019'a göre belirgin düştü, ama Moor Street ve çevre yolunun bazı noktalarında hâlâ yasal sınırın üstünde.", en: "Polluting vehicles entering central Birmingham pay a daily charge. Nitrogen dioxide has fallen clearly since 2019, but spots around Moor Street and the ring road are still above the legal limit.", de: "Schmutzige Fahrzeuge zahlen in der Innenstadt von Birmingham eine Tagesgebühr. Stickstoffdioxid ist seit 2019 deutlich gesunken, an der Moor Street und am Ring liegen einige Stellen aber noch über dem Grenzwert." },
    location: { provinces: ['Birmingham'] },
    tags: { pollution: ['air', 'noise'] },
    sources: [
      { label: "Wikipedia: Birmingham Clean Air Zone", url: 'https://en.wikipedia.org/wiki/Birmingham_Clean_Air_Zone', status: 'partly-verified' },
      { label: "University of Birmingham: Clean Air Zone reduces air pollution levels", url: 'https://birmingham.ac.uk/news/2023/clean-air-zone-reduces-air-pollution-levels-in-birmingham-study', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Ücret Gelirini Otobüs ve Bisiklet Yollarına Harca", en: "Spend the Charge Income on Buses and Cycle Lanes", de: "Gebühreneinnahmen in Busse und Radwege stecken" },
        effects: { budget: -60, happiness: +6, cleanliness: +10 },
        outcome: {
          what: { tr: "Merkeze elektrikli otobüs hatları ve korunaklı bisiklet yolları eklendi. Arabasız gelmek kolaylaştı, ücret tartışması yumuşadı.", en: "Electric bus routes and protected cycle lanes were added into the centre. Coming in without a car got easier, and the row over the charge softened.", de: "Ins Zentrum kamen E-Bus-Linien und geschützte Radwege. Ohne Auto zu kommen wurde einfacher, der Streit um die Gebühr flaute ab." },
          why: { tr: "Ücret yalnız caydırır; alternatif sunmazsa sadece cezaya dönüşür. Gelir alternatife harcanınca kural adil görünür.", en: "A charge only deters; without an alternative it becomes just a penalty. When the income funds the alternative, the rule looks fair.", de: "Eine Gebühr schreckt nur ab; ohne Alternative wird sie zur bloßen Strafe. Finanziert sie die Alternative, wirkt die Regel gerecht." }
        }
      },
      {
        text: { tr: "Çevre Yolunu Da Bölgeye Kat", en: "Bring the Ring Road into the Zone", de: "Den Ring in die Zone aufnehmen" },
        effects: { budget: +20, happiness: -10, cleanliness: +14 },
        outcome: {
          what: { tr: "Sınır genişledi, çevre yolundaki kirli kamyonlar da ücret ödemeye başladı. Nakliye firmaları zam yaptı.", en: "The boundary grew and dirty lorries on the ring road began paying too. Haulage firms raised their prices.", de: "Die Grenze wurde ausgeweitet, auch schmutzige Lkw auf dem Ring zahlten nun. Speditionen erhöhten ihre Preise." },
          why: { tr: "Sınırın hemen dışındaki yol, sınırın içinden kaçan trafiği toplar. En kirli noktaları kapsamayan bölge sorunu yer değiştirir.", en: "The road just outside the boundary collects the traffic avoiding the zone. A zone that leaves out the worst spots only moves the problem.", de: "Die Straße direkt außerhalb der Grenze sammelt den Verkehr, der die Zone meidet. Eine Zone ohne die schlimmsten Stellen verschiebt das Problem nur." }
        }
      },
      {
        text: { tr: "Ücreti Kaldır, Merkeze Müşteri Gelsin", en: "Scrap the Charge, Let Shoppers Back In", de: "Gebühr streichen, Kunden zurückholen" },
        effects: { budget: -30, happiness: +8, cleanliness: -14 },
        outcome: {
          what: { tr: "Ücret kalktı, alışveriş caddeleri cumartesi kalabalıklaştı. Ölçüm istasyonları yasal sınırı aşan nokta sayısının arttığını gösterdi.", en: "The charge went and the shopping streets filled up on Saturday. Monitoring stations showed more spots above the legal limit.", de: "Die Gebühr fiel, die Einkaufsstraßen füllten sich samstags. Die Messstationen zeigten mehr Stellen über dem Grenzwert." },
          why: { tr: "Kirli hava yasal sınırı aştığında şehir yeniden mahkemeye ya da bakanlığa hesap vermek zorunda kalır. Kazanılan müşteri, kaybedilen sağlıkla ödenir.", en: "When dirty air breaks the legal limit, the city has to answer to the courts or the ministry again. The shoppers won are paid for with health lost.", de: "Überschreitet die Luft den Grenzwert, muss die Stadt erneut Gerichten oder dem Ministerium Rede stehen. Die gewonnenen Kunden werden mit verlorener Gesundheit bezahlt." }
        }
      }
    ]
  },
  {
    id: 'midlands-ratcliffe-closure',
    regionId: 'midlands',
    title: { tr: "Son Kömür Santrali Kapandı", en: "The Last Coal Plant Has Closed", de: "Das letzte Kohlekraftwerk ist stillgelegt" },
    description: { tr: "Nottinghamshire'daki Ratcliffe-on-Soar, ülkenin son kömürlü santrali olarak kapandı. Dev soğutma kuleleri yıkılacak; alana ne yapılacağı tartışılıyor: veri merkezi mi, fabrika mı, temiz enerji merkezi mi?", en: "Ratcliffe-on-Soar in Nottinghamshire has closed as the country's last coal-fired power station. The huge cooling towers will come down, and the site's future is in debate: data centres, factories, or a clean energy hub?", de: "Ratcliffe-on-Soar in Nottinghamshire hat als letztes Kohlekraftwerk des Landes geschlossen. Die riesigen Kühltürme werden abgerissen; um die Zukunft des Geländes wird gestritten: Rechenzentren, Fabriken oder ein Zentrum für saubere Energie?" },
    location: { provinces: ['Nottinghamshire'] },
    tags: { pollution: ['energy', 'landuse'] },
    sources: [
      { label: "Wikipedia: Ratcliffe-on-Soar Power Station", url: 'https://en.wikipedia.org/wiki/Ratcliffe-on-Soar_power_station', status: 'partly-verified' },
      { label: "Rushcliffe Borough Council: have your say on plans for the power station site", url: 'https://www.rushcliffe.gov.uk/news-area/have-your-say-on-latest-plans-for-ratcliffe-on-soar-power-station-site/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Şebeke Bağlantısını Batarya ve Elektrolize Ver", en: "Give the Grid Connection to Batteries and Electrolysis", de: "Den Netzanschluss für Batterien und Elektrolyse nutzen" },
        effects: { budget: -80, happiness: +4, cleanliness: +12 },
        outcome: {
          what: { tr: "Santralin büyük şebeke bağlantısı batarya depolama ve hidrojen tesisine ayrıldı. Eski işçilerin bir kısmı yeni tesislerde iş buldu.", en: "The plant's large grid connection went to battery storage and a hydrogen plant. Some of the former workers found jobs at the new sites.", de: "Der große Netzanschluss ging an Batteriespeicher und eine Wasserstoffanlage. Ein Teil der früheren Belegschaft fand dort Arbeit." },
          why: { tr: "Eski santralin en değerli mirası şebekeye bağlı olmasıdır; yeni bağlantı yıllar sürer. Onu temiz enerjiye vermek, rüzgârın fazlasını saklamaya yarar.", en: "The old plant's most valuable legacy is its grid connection; a new one takes years. Using it for clean energy helps store surplus wind power.", de: "Das wertvollste Erbe des alten Kraftwerks ist sein Netzanschluss; ein neuer dauert Jahre. Ihn für saubere Energie zu nutzen, hilft überschüssigen Windstrom zu speichern." }
        }
      },
      {
        text: { tr: "Alanı Doğaya Bırak, Kül Havuzlarını Islak Alana Çevir", en: "Rewild the Site, Turn the Ash Lagoons into Wetland", de: "Gelände renaturieren, Aschebecken zu Feuchtgebieten machen" },
        effects: { budget: -60, happiness: -4, cleanliness: +15 },
        outcome: {
          what: { tr: "Kül havuzları örtülüp sulak alana çevrildi, kuşlar geldi. Yerel meclis, iş vaadinin kaybolduğunu söyledi.", en: "The ash lagoons were capped and turned into wetland, and the birds came. The local council said the promise of jobs had been lost.", de: "Die Aschebecken wurden abgedeckt und zu Feuchtgebieten, Vögel kamen. Der Gemeinderat sprach von verlorenen Jobversprechen." },
          why: { tr: "Kül havuzlarını kapatmak toprağa ve suya sızan metalleri durdurur. Ama bir bölgenin ekonomisi tek başına doğa alanıyla dönmez.", en: "Capping ash lagoons stops metals leaking into soil and water. But a region's economy does not run on a nature reserve alone.", de: "Aschebecken abzudecken stoppt das Auswaschen von Metallen in Boden und Wasser. Doch die Wirtschaft einer Region läuft nicht allein mit einem Naturgebiet." }
        }
      },
      {
        text: { tr: "En Yüksek Teklife Sat", en: "Sell to the Highest Bidder", de: "An den Meistbietenden verkaufen" },
        effects: { budget: +80, happiness: +2, cleanliness: -8 },
        outcome: {
          what: { tr: "Alanı bir lojistik şirketi aldı, depolar ve kamyon parkı yapıldı. A453 yolunda trafik yoğunlaştı.", en: "A logistics firm bought the site and built warehouses and a lorry park. Traffic on the A453 grew heavier.", de: "Ein Logistikunternehmen kaufte das Gelände und baute Lager und einen Lkw-Parkplatz. Auf der A453 nahm der Verkehr zu." },
          why: { tr: "Kasaya hızlı para gelir, ama güçlü bir şebeke bağlantısı gibi kıt bir değer, ona ihtiyacı olmayan bir depoya gitmiş olur.", en: "Quick money reaches the treasury, but something as scarce as a strong grid connection goes to warehouses that do not need it.", de: "Schnelles Geld kommt in die Kasse, doch ein so knappes Gut wie ein starker Netzanschluss geht an Lagerhallen, die ihn nicht brauchen." }
        }
      }
    ]
  },
  {
    id: 'wales-port-talbot-furnaces',
    regionId: 'wales',
    title: { tr: "Port Talbot'ta Yüksek Fırınlar Söndü", en: "The Blast Furnaces Go Out at Port Talbot", de: "In Port Talbot erlöschen die Hochöfen" },
    description: { tr: "Ülkenin en büyük çelik fabrikası Port Talbot'ta yüksek fırınlar kapandı; yerine hurdadan çelik eriten elektrikli ark ocağı kurulacak. Karbon salımı büyük ölçüde düşecek, ama iki bine yakın kişi işini kaybetti.", en: "The blast furnaces at Port Talbot, the country's largest steelworks, have shut; an electric arc furnace that melts scrap will replace them. Carbon emissions will fall sharply, but nearly two thousand people have lost their jobs.", de: "In Port Talbot, dem größten Stahlwerk des Landes, wurden die Hochöfen stillgelegt; ein Elektrolichtbogenofen, der Schrott schmilzt, soll sie ersetzen. Die CO₂-Emissionen sinken stark, doch fast zweitausend Menschen verloren ihre Arbeit." },
    location: { provinces: ['Neath Port Talbot'] },
    tags: { pollution: ['air', 'energy'] },
    sources: [
      { label: "Channel 4 News: nearly 2,000 jobs to be lost as Port Talbot braces for closure of blast furnace", url: 'https://www.channel4.com/news/nearly-2000-jobs-to-be-lost-as-port-talbot-braces-for-closure-of-blast-furnace', status: 'partly-verified' },
      { label: "RTÉ: Last blast furnace shuts down at Port Talbot", url: 'https://www.rte.ie/news/business/2024/0930/1472685-last-blast-furnace-shuts-down-at-port-talbot-in-wales', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "İşsiz Kalanlara Ark Ocağı ve Rüzgâr Eğitimi", en: "Train Laid-Off Workers for the Arc Furnace and Wind", de: "Entlassene für Lichtbogenofen und Windkraft schulen" },
        effects: { budget: -90, happiness: +8, cleanliness: +8 },
        outcome: {
          what: { tr: "Kasabada eğitim merkezi açıldı; işçilerin bir kısmı ark ocağının inşaatına, bir kısmı Kelt Denizi rüzgâr projelerine geçti.", en: "A training centre opened in town; some workers moved to building the arc furnace, others to Celtic Sea wind projects.", de: "Im Ort öffnete ein Schulungszentrum; ein Teil wechselte auf die Baustelle des Lichtbogenofens, ein Teil zu Windprojekten in der Keltischen See." },
          why: { tr: "Temiz sanayiye geçişin bedeli işini kaybedenlere bırakılırsa, kasaba bir sonraki geçişe de karşı çıkar.", en: "If the cost of moving to cleaner industry is left to those who lose their jobs, the town will oppose the next transition too.", de: "Bleiben die Kosten des Umstiegs auf sauberere Industrie bei denen, die ihre Arbeit verlieren, wehrt sich der Ort auch gegen den nächsten Umstieg." }
        }
      },
      {
        text: { tr: "Ark Ocağını Hızlandır, Yenilenebilir Elektrik Sağla", en: "Speed Up the Arc Furnace on Renewable Power", de: "Lichtbogenofen beschleunigen, mit Ökostrom" },
        effects: { budget: -70, happiness: -4, cleanliness: +15 },
        outcome: {
          what: { tr: "Ocağa doğrudan rüzgâr elektriği bağlayan sözleşme imzalandı, inşaat bir yıl öne çekildi. İşsizlik süresi kısaldı ama işçi sayısı eskisinin yarısı kaldı.", en: "A contract to feed the furnace directly with wind power was signed and construction brought forward a year. The gap without work shortened, but the workforce stayed at half its old size.", de: "Ein Vertrag versorgt den Ofen direkt mit Windstrom, der Bau wurde um ein Jahr vorgezogen. Die Zeit ohne Arbeit wurde kürzer, die Belegschaft blieb halb so groß wie früher." },
          why: { tr: "Ark ocağı hurdayı elektrikle eritir; salımı, kullandığı elektriğin temizliğine bağlıdır. Daha az işçi gerektirir, bu yüzden geçiş kendiliğinden adil olmaz.", en: "An arc furnace melts scrap with electricity; its emissions depend on how clean that electricity is. It needs fewer workers, so the switch is not fair by itself.", de: "Ein Lichtbogenofen schmilzt Schrott mit Strom; seine Emissionen hängen davon ab, wie sauber der Strom ist. Er braucht weniger Leute, gerecht wird der Umstieg also nicht von selbst." }
        }
      },
      {
        text: { tr: "Bir Yüksek Fırını Yeniden Yak", en: "Relight One Blast Furnace", de: "Einen Hochofen wieder anfeuern" },
        effects: { budget: -120, happiness: +10, cleanliness: -14 },
        outcome: {
          what: { tr: "Devlet desteğiyle bir fırın yeniden yakıldı, işçilerin bir kısmı döndü. Kasabanın üstündeki toz geri geldi.", en: "With state support one furnace was relit and some workers came back. The dust over the town returned.", de: "Mit staatlicher Hilfe wurde ein Ofen wieder angefeuert, ein Teil der Arbeiter kehrte zurück. Der Staub über der Stadt kam zurück." },
          why: { tr: "Yüksek fırın, Galler'in en büyük tek karbon kaynağıydı. Eski düzeni geri getirmek işi bugün korur, yarın daha pahalı bir kapanış hazırlar.", en: "The blast furnaces were Wales's largest single source of carbon. Bringing back the old way protects jobs today and sets up a costlier closure tomorrow.", de: "Die Hochöfen waren die größte einzelne CO₂-Quelle in Wales. Das Alte zurückzuholen schützt heute Jobs und bereitet morgen eine teurere Schließung vor." }
        }
      }
    ]
  },
  {
    id: 'wales-ffos-y-fran-restoration',
    regionId: 'wales',
    title: { tr: "Ffos-y-fran'ın Kapanmayan Çukuru", en: "The Pit at Ffos-y-fran That Was Never Filled", de: "Die Grube von Ffos-y-fran, die nie verfüllt wurde" },
    description: { tr: "Merthyr Tydfil'in hemen yanındaki dev açık kömür ocağı kapandı, ama onarım için ayrılan fon çukuru doldurmaya yetmiyor. İzin bittikten sonra bir yılı aşkın süre daha kazıldı; kasaba yaklaşık 150 metre derinlikte bir çukurla baş başa.", en: "The huge opencast coal mine right next to Merthyr Tydfil has closed, but the fund set aside for restoration is not enough to fill the pit. Digging went on for more than a year after the permit ran out; the town is left with a hole about 150 metres deep.", de: "Der riesige Kohletagebau direkt neben Merthyr Tydfil ist geschlossen, doch der Sanierungsfonds reicht nicht, um die Grube zu füllen. Nach Ablauf der Genehmigung wurde noch über ein Jahr gegraben; zurück bleibt ein etwa 150 Meter tiefes Loch." },
    location: { provinces: ['Merthyr Tydfil'] },
    tags: { pollution: ['landuse', 'water', 'hazard'] },
    sources: [
      { label: "Senedd Research: the legacy of opencast mining in Wales", url: 'https://research.senedd.wales/research-articles/a-landscape-ever-changed-the-legacy-of-opencast-mining-in-wales/', status: 'partly-verified' },
      { label: "Nation.Cymru: new fears over restoration of Wales's biggest opencast mine", url: 'https://nation.cymru/news/new-fears-over-restoration-of-wales-biggest-opencast-mine-as-company-fails-to-file-accounts/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Şirket ve Yöneticilerinden Tam Onarım Bedelini Al", en: "Make the Company and Its Directors Pay in Full", de: "Firma und Geschäftsführer voll zahlen lassen" },
        effects: { budget: -30, happiness: +6, cleanliness: +5 },
        outcome: {
          what: { tr: "Dava açıldı, fondaki parayla kenarlar çitlenip bir bölümü dolduruldu. Mahkeme uzadıkça çukurdaki su birikmeye devam etti.", en: "A lawsuit was filed, and the money already in the fund paid for fencing and filling one side. As the case dragged on, water kept collecting in the pit.", de: "Klage wurde erhoben, mit dem Geld im Fonds wurde eingezäunt und eine Seite verfüllt. Während das Verfahren dauerte, sammelte sich weiter Wasser in der Grube." },
          why: { tr: "Onarım bedeli kazının bedelinin parçasıdır. Ödetmezsen sonraki şirkete aynı yolun açık olduğunu söylemiş olursun.", en: "Restoration is part of the cost of digging. If you don't make them pay, you tell the next company the same route is open.", de: "Die Sanierung gehört zu den Kosten des Grabens. Wer sie nicht eintreibt, sagt der nächsten Firma, dass derselbe Weg offen ist." }
        }
      },
      {
        text: { tr: "Kamu Parasıyla Hemen Güvenli Hale Getir", en: "Make It Safe Now with Public Money", de: "Sofort mit öffentlichem Geld sichern" },
        effects: { budget: -110, happiness: +2, cleanliness: +15 },
        outcome: {
          what: { tr: "Çukurun kenarları yumuşatıldı, su drenajı kuruldu, alan ağaçlandırılmaya başladı. Vergi mükellefleri faturayı kirletenin değil kendilerinin ödediğini sordu.", en: "The pit's edges were graded, drainage was installed and planting began. Taxpayers asked why they, not the polluter, were paying.", de: "Die Grubenränder wurden abgeflacht, eine Entwässerung gebaut, die Aufforstung begann. Steuerzahler fragten, warum sie statt des Verursachers zahlen." },
          why: { tr: "Açık çukur heyelan ve sel riskidir; beklemek o riski kasabaya bırakır. Ama kamunun ödediği her onarım, kirletenin kârını büyütür.", en: "An open pit is a landslide and flood risk; waiting leaves that risk with the town. But every repair the public pays for adds to the polluter's profit.", de: "Eine offene Grube birgt Rutsch- und Flutgefahr; Warten lässt dieses Risiko beim Ort. Doch jede Sanierung auf Staatskosten vergrößert den Gewinn des Verursachers." }
        }
      },
      {
        text: { tr: "Ucuz Plan: Çukuru Göle Çevir", en: "The Cheap Plan: Turn the Pit into a Lake", de: "Der billige Plan: Grube zum See machen" },
        effects: { budget: -20, happiness: -6, cleanliness: -6 },
        outcome: {
          what: { tr: "Çukur yağmur suyuyla dolmaya bırakıldı. Göl metal tuzlarıyla turuncuya döndü ve yüzmek yasaklandı.", en: "The pit was left to fill with rainwater. The lake turned orange with metal salts and swimming was banned.", de: "Die Grube lief mit Regenwasser voll. Der See färbte sich durch Metallsalze orange, Baden wurde verboten." },
          why: { tr: "Kömür ocağının kayalarından süzülen su asitli ve metallidir. Göl planı en ucuzudur çünkü sorunu çözmez, suyun altına saklar.", en: "Water draining through coal-mine rock is acidic and full of metals. The lake plan is the cheapest because it does not solve the problem, it hides it underwater.", de: "Wasser, das durch Tagebaugestein sickert, ist sauer und metallhaltig. Der Seeplan ist der billigste, weil er das Problem nicht löst, sondern unter Wasser versteckt." }
        }
      }
    ]
  },
  {
    id: 'wales-swansea-tidal-lagoon',
    regionId: 'wales',
    title: { tr: "Swansea Körfezi'ne Gelgit Lagünü", en: "A Tidal Lagoon for Swansea Bay", de: "Eine Gezeitenlagune für die Swansea-Bucht" },
    description: { tr: "Swansea Körfezi'nde gelgitle elektrik üretecek bir lagün yeniden gündemde. Hükümet 2018'de maliyetli bulup reddetmişti; yeni planı yapanlar onlarca yıl sürecek öngörülebilir elektrik vaat ediyor, karşı çıkanlar maliyeti ve körfezin akıntısının değişmesini soruyor.", en: "A lagoon that would make electricity from the tides in Swansea Bay is back on the table. The government rejected it as too costly in 2018; its backers promise decades of predictable power, while critics ask about the cost and the bay's changing currents.", de: "Eine Lagune, die in der Swansea-Bucht Strom aus den Gezeiten erzeugen soll, ist wieder im Gespräch. Die Regierung lehnte sie 2018 als zu teuer ab; die Befürworter versprechen jahrzehntelang planbaren Strom, Kritiker fragen nach den Kosten und veränderten Strömungen in der Bucht." },
    location: { provinces: ['Swansea'] },
    tags: { pollution: ['energy', 'marine'] },
    sources: [
      { label: "Wikipedia: Tidal Lagoon Swansea Bay", url: 'https://en.wikipedia.org/wiki/Tidal_Lagoon_Swansea_Bay', status: 'partly-verified' },
      { label: "GOV.UK: Welsh Secretary responds to decision on the proposed Swansea tidal lagoon", url: 'https://www.gov.uk/government/news/welsh-secretary-responds-to-decision-on-the-proposed-swansea-tidal-lagoon', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Lagünü Destekle, Balık Geçitleriyle Yap", en: "Back the Lagoon, Build It with Fish Passes", de: "Lagune fördern, mit Fischpässen bauen" },
        effects: { budget: -120, happiness: +4, cleanliness: +15 },
        outcome: {
          what: { tr: "Uzun vadeli elektrik sözleşmesi imzalandı, türbinlere balık geçişi şartı kondu. İnşaat Swansea'ye iş getirdi; fatura on yıllara yayıldı.", en: "A long-term power contract was signed, with fish passes required on the turbines. Construction brought work to Swansea; the cost was spread over decades.", de: "Ein langfristiger Stromvertrag wurde geschlossen, mit Fischpässen als Auflage. Der Bau brachte Arbeit nach Swansea; die Kosten verteilen sich auf Jahrzehnte." },
          why: { tr: "Gelgit, saati önceden bilinen tek yenilenebilir kaynaktır. Pahalı başlar ama yüz yıldan uzun çalışabilir; asıl soru kimin ne kadar süre ödediğidir.", en: "Tides are the one renewable source whose timing is known in advance. It starts expensive but can run for over a century; the real question is who pays and for how long.", de: "Die Gezeiten sind die einzige erneuerbare Quelle, deren Zeitpunkt man im Voraus kennt. Sie beginnt teuer, kann aber über hundert Jahre laufen; die eigentliche Frage ist, wer wie lange zahlt." }
        }
      },
      {
        text: { tr: "Lagün Yerine Açık Deniz Rüzgârı", en: "Offshore Wind Instead of the Lagoon", de: "Offshore-Wind statt der Lagune" },
        effects: { budget: -70, happiness: -2, cleanliness: +10 },
        outcome: {
          what: { tr: "Kelt Denizi'nde rüzgâr sahası ihalesi açıldı, megavat başı maliyet daha düşük çıktı. Swansea yerel bir proje kaybettiğini düşündü.", en: "A Celtic Sea wind tender opened and the cost per megawatt came out lower. Swansea felt it had lost a local project.", de: "In der Keltischen See wurde Wind ausgeschrieben, die Kosten je Megawatt lagen niedriger. Swansea fühlte sich um ein lokales Projekt gebracht." },
          why: { tr: "Rüzgâr bugün daha ucuz bir megavat sunar ama rüzgârsız günde durur. Ucuzluk ile öngörülebilirlik farklı ihtiyaçlardır.", en: "Wind offers a cheaper megawatt today but stops on calm days. Cheapness and predictability are different needs.", de: "Wind liefert heute billigere Megawatt, steht aber bei Flaute still. Billig und planbar sind verschiedene Bedürfnisse." }
        }
      },
      {
        text: { tr: "Pahalı, Rafa Kaldır", en: "Too Expensive, Shelve It", de: "Zu teuer, auf Eis legen" },
        effects: { budget: +10, happiness: +6, cleanliness: -4 },
        outcome: {
          what: { tr: "Proje yine rafa kalktı, faturalara ek yük binmedi. Ülke kış akşamlarındaki elektrik açığını gaz santralleriyle kapatmaya devam etti.", en: "The project was shelved again and bills stayed as they were. The country kept filling its winter evening gap with gas plants.", de: "Das Projekt landete erneut in der Schublade, die Rechnungen blieben gleich. Das Land deckte die Winterabendlücke weiter mit Gaskraftwerken." },
          why: { tr: "Yapılmayan temiz santralin yerini bir yerde bir baca doldurur; ucuz görünen karar faturayı başka hesaba yazar.", en: "The clean plant that is not built gets replaced by a smokestack somewhere; the decision that looks cheap writes the bill into another account.", de: "Das saubere Kraftwerk, das nicht gebaut wird, ersetzt anderswo ein Schornstein; die billig wirkende Entscheidung bucht die Rechnung auf ein anderes Konto." }
        }
      }
    ]
  },
  {
    id: 'se-heathrow-third-runway',
    regionId: 'southern-england',
    title: { tr: "Heathrow'a Üçüncü Pist", en: "A Third Runway at Heathrow", de: "Eine dritte Startbahn in Heathrow" },
    description: { tr: "Hükümet Heathrow'a üçüncü pist için destek açıkladı: büyüme ve iş vaat ediliyor. Londra belediye başkanı gürültü, hava kirliliği ve iklim hedefleri yüzünden karşı; pistin geçeceği köyler yerinden olacak.", en: "The government has announced support for a third runway at Heathrow, promising growth and jobs. London's mayor opposes it over noise, air pollution and climate targets; villages on the runway's path would be removed.", de: "Die Regierung unterstützt eine dritte Startbahn in Heathrow und verspricht Wachstum und Jobs. Londons Bürgermeister ist wegen Lärm, Luftverschmutzung und Klimazielen dagegen; Dörfer auf der Trasse müssten weichen." },
    location: { provinces: ['Hillingdon'] },
    tags: { pollution: ['air', 'noise', 'energy'] },
    sources: [
      { label: "GOV.UK: Government backs Heathrow expansion to kickstart economic growth", url: 'https://www.gov.uk/government/news/government-backs-heathrow-expansion-to-kickstart-economic-growth', status: 'partly-verified' },
      { label: "Big Issue: Heathrow third runway backlash", url: 'https://www.bigissue.com/news/environment/heathrow-airport-third-runway-rachel-reeves-backlash/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Pisti Reddet, Kısa Uçuşları Trene Kaydır", en: "Refuse the Runway, Shift Short Flights to Rail", de: "Startbahn ablehnen, Kurzstrecken auf die Bahn" },
        effects: { budget: -60, happiness: -6, cleanliness: +15 },
        outcome: {
          what: { tr: "Pist rafa kalktı, İskoçya ve Kuzey İngiltere'ye hızlı tren seferleri sıklaştı. İş dünyası büyüme fırsatının kaçtığını söyledi.", en: "The runway was shelved and fast trains to Scotland and the North ran more often. Business groups said a chance for growth had been lost.", de: "Die Startbahn wurde verworfen, schnelle Züge nach Schottland und in den Norden fuhren häufiger. Wirtschaftsverbände sprachen von einer verpassten Wachstumschance." },
          why: { tr: "Havacılık salımı azaltması en zor sektörlerden biridir. Kapasiteyi büyütmek salımı büyütür; kısa uçuşu trene almak kapasiteyi boşaltır.", en: "Aviation is one of the hardest sectors to cut emissions in. Growing capacity grows emissions; moving short flights to rail frees up capacity.", de: "Die Luftfahrt gehört zu den Sektoren, deren Emissionen am schwersten zu senken sind. Mehr Kapazität heißt mehr Emissionen; Kurzstrecken auf die Bahn zu verlagern schafft Platz." }
        }
      },
      {
        text: { tr: "Pisti Yap, Gece Uçuşu Yasağı ve Gürültü Fonu", en: "Build It with a Night Flight Ban and a Noise Fund", de: "Bauen, mit Nachtflugverbot und Lärmfonds" },
        dirty: false, // allowed only under strict terms
        effects: { budget: +60, happiness: +4, cleanliness: -8 },
        outcome: {
          what: { tr: "Pist onaylandı, geceleri uçuş yasaklandı, evlere ses yalıtımı yapıldı. Uçuş sayısı yine de arttı.", en: "The runway was approved, night flights were banned and homes were soundproofed. The number of flights still went up.", de: "Die Startbahn wurde genehmigt, Nachtflüge verboten, Häuser schallgedämmt. Die Zahl der Flüge stieg trotzdem." },
          why: { tr: "Gece yasağı uykuyu korur, yalıtım evin içini korur. İkisi de uçuşların salımını değiştirmez.", en: "A night ban protects sleep and insulation protects the inside of homes. Neither changes the emissions of the flights.", de: "Ein Nachtflugverbot schützt den Schlaf, Dämmung das Innere der Häuser. Beides ändert nichts an den Emissionen der Flüge." }
        }
      },
      {
        text: { tr: "Büyüme Her Şeyden Önce, Sınırsız Yap", en: "Growth Comes First, Build Without Limits", de: "Wachstum zuerst, ohne Auflagen bauen" },
        effects: { budget: +110, happiness: -10, cleanliness: -16 },
        outcome: {
          what: { tr: "Pist kısıtsız açıldı, yeni rotalar eklendi. Hillingdon'da okulların üzerinden her doksan saniyede bir uçak geçmeye başladı.", en: "The runway opened without limits and new routes were added. In Hillingdon a plane began passing over schools every ninety seconds.", de: "Die Startbahn öffnete ohne Auflagen, neue Strecken kamen hinzu. In Hillingdon flog alle neunzig Sekunden ein Flugzeug über die Schulen." },
          why: { tr: "Bir havalimanının bedeli ekonomik hesapta küçük, pistin altında yaşayanlar için büyüktür. Kısıt koymamak, o bedeli tamamen onlara bırakır.", en: "An airport's cost is small in the economic sums but large for those living under the runway. Setting no limits leaves that whole cost with them.", de: "Die Kosten eines Flughafens sind in der Wirtschaftsrechnung klein, für die Menschen unter der Startbahn groß. Keine Auflagen lassen ihnen diese Kosten ganz." }
        }
      }
    ]
  },
  {
    id: 'se-southern-water-sewage',
    regionId: 'southern-england',
    seasons: [1, 2],
    title: { tr: "Kent Kıyısında Atık Su", en: "Sewage on the Kent Coast", de: "Abwasser an der Küste von Kent" },
    description: { tr: "Southern Water, Kent, Hampshire ve Sussex'e binlerce kez yasadışı atık su boşalttığı için rekor 90 milyon sterlin cezaya çarptırılmıştı. Whitstable'da yine taşma oldu; istiridye yatakları ve yaz plajları kapanma riskinde.", en: "Southern Water was handed a record £90m fine for thousands of illegal sewage discharges into Kent, Hampshire and Sussex. Whitstable has had another spill; the oyster beds and summer beaches face closure.", de: "Southern Water erhielt eine Rekordstrafe von 90 Millionen Pfund für Tausende illegale Abwassereinleitungen in Kent, Hampshire und Sussex. In Whitstable gab es erneut einen Überlauf; Austernbänke und Sommerstrände drohen geschlossen zu werden." },
    location: { provinces: ['Kent'] },
    tags: { pollution: ['marine', 'water'] },
    sources: [
      { label: "GOV.UK: Record £90m fine for Southern Water following EA prosecution", url: 'https://www.gov.uk/government/news/record-90m-fine-for-southern-water-following-ea-prosecution', status: 'partly-verified' },
      { label: "GOV.UK: Southern Water admits sea pollution", url: 'https://www.gov.uk/government/news/southern-water-admits-sea-pollution', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Yönetici Primlerini Yasakla, Kârı Altyapıya Bağla", en: "Ban Executive Bonuses, Tie Profits to Infrastructure", de: "Managerboni verbieten, Gewinne an Infrastruktur binden" },
        effects: { budget: -20, happiness: +8, cleanliness: +10 },
        outcome: {
          what: { tr: "Yasal hedefleri tutturamayan şirketin yöneticileri prim alamadı, temettü dağıtımı durduruldu. Şirket kredi notunun düştüğünü söyledi.", en: "Executives at a company missing its legal targets got no bonuses, and dividends were stopped. The company said its credit rating had fallen.", de: "Die Manager einer Firma, die ihre gesetzlichen Ziele verfehlt, bekamen keine Boni, Dividenden wurden gestoppt. Die Firma meldete eine schlechtere Bonität." },
          why: { tr: "Ceza şirketin kasasından çıkar ve çoğu zaman faturalara geri döner. Karar verenlerin kendi gelirini bağlamak davranışı daha doğrudan değiştirir.", en: "A fine comes out of the company's coffers and often comes back on bills. Tying the decision-makers' own pay changes behaviour more directly.", de: "Eine Strafe kommt aus der Firmenkasse und oft über die Rechnungen zurück. Das eigene Einkommen der Entscheider zu koppeln, verändert Verhalten direkter." }
        }
      },
      {
        text: { tr: "Kıyı Kasabalarına Büyük Arıtma Yatırımı", en: "Major Treatment Upgrades for Coastal Towns", de: "Große Klärwerksausbauten für Küstenorte" },
        effects: { budget: -110, happiness: -6, cleanliness: +16 },
        outcome: {
          what: { tr: "Whitstable ve çevresindeki arıtma tesisleri büyütüldü, depolama tünelleri kazıldı. Su faturaları yükseldi.", en: "Treatment plants around Whitstable were enlarged and storage tunnels dug. Water bills went up.", de: "Die Klärwerke rund um Whitstable wurden erweitert, Speichertunnel gegraben. Die Wasserrechnungen stiegen." },
          why: { tr: "Yaz nüfusu artan kıyı kasabalarında arıtma kapasitesi kışa göre kurulmuştur. Kapasite büyümezse her yaz yağmuru taşmaya dönüşür.", en: "Treatment in coastal towns whose population swells in summer was sized for winter. Without more capacity, every summer rain becomes a spill.", de: "Die Klärkapazität von Küstenorten, deren Bevölkerung im Sommer wächst, ist auf den Winter ausgelegt. Ohne mehr Kapazität wird jeder Sommerregen zum Überlauf." }
        }
      },
      {
        text: { tr: "Plajlara Uyarı Tabelası Yeter", en: "Warning Signs on the Beaches Will Do", de: "Warnschilder an den Stränden genügen" },
        effects: { budget: -5, happiness: -4, cleanliness: -12 },
        outcome: {
          what: { tr: "Plajlara 'yüzmek önerilmez' tabelaları asıldı. Turistler yaz boyunca kumsalın yarısını boş buldu.", en: "'Swimming not advised' signs went up on the beaches. Tourists found half the seafront empty all summer.", de: "An den Stränden hingen Schilder: Baden nicht empfohlen. Touristen fanden den halben Strand den ganzen Sommer leer." },
          why: { tr: "Uyarı insanı sudan uzak tutar, suyu temizlemez. Kıyı ekonomisi denize girilebilmesine bağlıdır.", en: "A warning keeps people out of the water; it does not clean the water. A coastal economy depends on people being able to swim.", de: "Eine Warnung hält Menschen aus dem Wasser, macht es aber nicht sauber. Eine Küstenwirtschaft hängt davon ab, dass man baden kann." }
        }
      }
    ]
  },
  {
    id: 'se-stonehenge-tunnel',
    regionId: 'southern-england',
    title: { tr: "Stonehenge'in Yanından Tünel", en: "A Tunnel Past Stonehenge", de: "Ein Tunnel an Stonehenge vorbei" },
    description: { tr: "Stonehenge'in yanından geçen A303 yolu yazın kilometrelerce tıkanıyor. Taşların güneyinden, dünya mirası alanının altından geçecek tünel yüksek maliyet yüzünden iptal edildi; arkeologlar kazının alana zarar vereceğini söylüyordu, köylüler ise trafiği istemiyor.", en: "The A303 past Stonehenge jams for miles in summer. A plan for a tunnel south of the stones, under the World Heritage site, was cancelled over its cost; archaeologists said digging it would damage the site, while villagers just want the traffic gone.", de: "Die A303 an Stonehenge vorbei staut sich im Sommer kilometerweit. Ein Tunnel südlich der Steine, unter dem Welterbegebiet hindurch, wurde wegen der Kosten gestrichen; Archäologen warnten, der Bau würde es schädigen, die Dorfbewohner wollen den Verkehr loswerden." },
    location: { provinces: ['Wiltshire'] },
    tags: { pollution: ['heritage', 'air', 'landuse'] },
    sources: [
      { label: "Wikipedia: Stonehenge road tunnel", url: 'https://en.wikipedia.org/wiki/Stonehenge_road_tunnel', status: 'partly-verified' },
      { label: "The Construction Index: Stonehenge tunnel cancelled", url: 'https://www.theconstructionindex.co.uk/news/view/stonehenge-tunnel-cancelled', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Tünel Yok, Yaz Otobüsü ve Akıllı Trafik", en: "No Tunnel: Summer Buses and Smart Traffic", de: "Kein Tunnel: Sommerbusse und Verkehrssteuerung" },
        effects: { budget: -30, happiness: +4, cleanliness: +8 },
        outcome: {
          what: { tr: "Yazın park-et-bin otobüsleri çalıştı, yoğun saatlerde şerit düzeni değişti. Kuyruk kısaldı ama bitmedi.", en: "Park-and-ride buses ran in summer and lanes were rearranged at peak times. The queue got shorter but did not end.", de: "Im Sommer fuhren Park-and-Ride-Busse, zu Stoßzeiten wurden die Spuren umgestellt. Der Stau wurde kürzer, verschwand aber nicht." },
          why: { tr: "Yeni yol çoğu zaman yeni trafik çeker. Var olan yolu iyi yönetmek, toprağa dokunmadan kuyruğun bir kısmını eritir.", en: "A new road often draws new traffic. Managing the existing road well melts part of the queue without touching the ground.", de: "Eine neue Straße zieht oft neuen Verkehr an. Die bestehende gut zu steuern, löst einen Teil des Staus auf, ohne den Boden anzutasten." }
        }
      },
      {
        text: { tr: "Uzun Tünel: Mirası Tamamen Geç", en: "A Long Tunnel That Clears the Whole Heritage Site", de: "Ein langer Tunnel unter dem ganzen Welterbe" },
        effects: { budget: -130, happiness: +8, cleanliness: +2 },
        outcome: {
          what: { tr: "Tünel, girişleri dünya mirası alanının dışına çıkacak kadar uzatıldı. Maliyet iki katına çıktı, kuyruk kalktı.", en: "The tunnel was lengthened so its portals sit outside the World Heritage site. The cost doubled and the queue disappeared.", de: "Der Tunnel wurde so verlängert, dass die Portale außerhalb des Welterbes liegen. Die Kosten verdoppelten sich, der Stau verschwand." },
          why: { tr: "Kısa tünelin girişleri tam da korunması gereken alana denk gelir. Uzun tünel mirası korur ama aynı parayla çok sayıda başka iş yapılabilirdi.", en: "A short tunnel's portals land right in the area that needs protecting. A long one protects the heritage, but the same money could have done many other things.", de: "Die Portale eines kurzen Tunnels liegen mitten im schützenswerten Gebiet. Ein langer schützt das Erbe, doch mit demselben Geld ließe sich viel anderes tun." }
        }
      },
      {
        text: { tr: "Yolu Genişlet, Taşların Yanından Geçsin", en: "Widen the Road Past the Stones", de: "Die Straße neben den Steinen verbreitern" },
        effects: { budget: +30, happiness: +6, cleanliness: -12 },
        outcome: {
          what: { tr: "Tünele ayrılan paranın bir kısmı kasada kaldı ve yol genişledi. Kazı sırasında tarih öncesi mezarlar bulundu ve iş durdu. UNESCO alanı tehlike listesine almakla uyardı.", en: "Part of the tunnel money stayed in the treasury and the road was widened. Prehistoric burials turned up during the work, and it stopped. UNESCO warned it could put the site on its danger list.", de: "Ein Teil des Tunnelgelds blieb in der Kasse, die Straße wurde breiter. Beim Bau fand man vorgeschichtliche Gräber, die Arbeiten stoppten. Die UNESCO drohte mit der Roten Liste." },
          why: { tr: "Stonehenge yalnız taş çemberden ibaret değildir; çevresindeki toprak binlerce yıllık izlerle doludur. Yolu genişletmek o izlerin üzerinden geçmektir.", en: "Stonehenge is more than the stone circle; the land around it is full of traces thousands of years old. Widening the road means driving over them.", de: "Stonehenge ist mehr als der Steinkreis; der Boden ringsum steckt voller jahrtausendealter Spuren. Die Straße zu verbreitern heißt, über sie hinwegzubauen." }
        }
      }
    ]
  },
  {
    id: 'ni-mobuoy-dump',
    regionId: 'northern-ireland',
    title: { tr: "Mobuoy'daki Yasadışı Çöplük", en: "The Illegal Dump at Mobuoy", de: "Die illegale Deponie von Mobuoy" },
    description: { tr: "Derry yakınındaki Mobuoy'da yüz binlerce ton atık yıllarca izinsiz gömüldü. Alan, şehrin içme suyunun önemli bir kısmını sağlayan Faughan Nehri'nin hemen yanında; temizlik faturası 160 milyon sterlini aşıyor, sorumlular ise neredeyse hiç ödemedi.", en: "Hundreds of thousands of tonnes of waste were buried without a permit at Mobuoy near Derry for years. The site sits right beside the River Faughan, which supplies much of the city's drinking water; the clean-up bill tops £160m, and those responsible have paid almost nothing.", de: "In Mobuoy bei Derry wurden jahrelang Hunderttausende Tonnen Abfall ohne Genehmigung vergraben. Das Gelände liegt direkt am Fluss Faughan, aus dem ein großer Teil des Trinkwassers der Stadt kommt; die Sanierung kostet über 160 Millionen Pfund, die Verantwortlichen haben fast nichts gezahlt." },
    location: { provinces: ['Derry'] },
    tags: { pollution: ['waste', 'water', 'groundwater'] },
    sources: [
      { label: "DAERA: Mobuoy remediation project", url: 'https://www.daera-ni.gov.uk/articles/mobuoy-remediation-project', status: 'partly-verified' },
      { label: "Irish News: taxpayer facing £160m clean-up bill for illegal dump", url: 'https://irishnews.com/news/northern-ireland/taxpayer-facing-160m-clean-up-bill-for-illegal-dump-but-less-than-40k-handed-over-by-people-responsible-NUMLX6YBQFCKVGEXLYPQIBAWZY/', status: 'partly-verified' },
      { label: "RTÉ: the Mobuoy dump near Derry", url: 'https://www.rte.ie/news/2025/0609/1517475-mobuoy-derry-dump', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Nehir Tarafına Sızdırmaz Perde, Sonra Kazı", en: "A Cut-Off Wall on the River Side, Then Dig It Out", de: "Dichtwand zum Fluss hin, dann ausgraben" },
        effects: { budget: -120, happiness: +4, cleanliness: +16 },
        outcome: {
          what: { tr: "Nehre bakan tarafa yeraltı perdesi çekildi, en tehlikeli bölümler kazılıp lisanslı tesise taşındı. İş yıllar sürecek.", en: "An underground barrier went in on the river side, and the most dangerous sections were dug out and taken to licensed sites. The work will take years.", de: "Zur Flussseite wurde eine unterirdische Wand gezogen, die gefährlichsten Teile ausgegraben und in genehmigte Anlagen gebracht. Die Arbeit dauert Jahre." },
          why: { tr: "Gömülü atıktan sızan su yavaş ama durmadan nehre ilerler. İçme suyu kaynağının yanında beklemek en pahalı seçenektir.", en: "Water leaching from buried waste moves slowly but steadily towards the river. Next to a drinking water source, waiting is the most expensive option.", de: "Sickerwasser aus vergrabenem Abfall wandert langsam, aber stetig zum Fluss. Neben einer Trinkwasserquelle ist Warten die teuerste Option." }
        }
      },
      {
        text: { tr: "Kamu Soruşturması ve Mal Varlığına El Koyma", en: "A Public Inquiry and Asset Seizures", de: "Öffentliche Untersuchung und Vermögenseinzug" },
        effects: { budget: -30, happiness: +8, cleanliness: +4 },
        outcome: {
          what: { tr: "Soruşturma açıldı, çöplüğü işletenlerin mal varlığı izlenmeye başlandı. Alanı izlemekle yetinildi.", en: "An inquiry opened and the dump operators' assets began to be traced. Meanwhile the site was only monitored.", de: "Eine Untersuchung begann, das Vermögen der Betreiber wurde aufgespürt. Das Gelände selbst wurde derweil nur überwacht." },
          why: { tr: "Yasadışı çöplüğün kârı, ödenmeyen vergi ve bertaraf ücretidir. O kârı geri almak bir sonraki çöplüğü caydırır ama mevcut atığı yerinden kaldırmaz.", en: "An illegal dump's profit is the tax and disposal fees it never paid. Taking that profit back deters the next dump but does not shift the waste already there.", de: "Der Gewinn einer illegalen Deponie sind nicht gezahlte Steuern und Entsorgungsgebühren. Ihn zurückzuholen schreckt die nächste ab, bewegt aber nicht den vorhandenen Abfall." }
        }
      },
      {
        text: { tr: "Üstünü Ört, İzle, Para Yok", en: "Cap It, Watch It, No Money", de: "Abdecken, beobachten, kein Geld" },
        effects: { budget: -10, happiness: -8, cleanliness: -8 },
        outcome: {
          what: { tr: "Alanın üstü toprakla örtüldü, ölçüm sürdü. Bir kış yağmurundan sonra izleme noktasında yükselen kimyasal değerler raporlandı.", en: "The site was covered with soil and monitoring went on. After a winter of rain, rising chemical readings were reported at one monitoring point.", de: "Das Gelände wurde mit Erde abgedeckt, die Messungen liefen weiter. Nach einem verregneten Winter meldete eine Messstelle steigende Chemikalienwerte." },
          why: { tr: "Üstünü örtmek yağmurun bir kısmını tutar ama alttaki atık yerinde kalır. Ölçüm ancak sızıntı başladıktan sonra haber verir.", en: "A cover keeps out some rain, but the waste beneath stays. Monitoring only tells you once the leak has started.", de: "Eine Abdeckung hält etwas Regen ab, doch der Abfall bleibt darunter. Messungen melden sich erst, wenn das Leck begonnen hat." }
        }
      }
    ]
  },
  {
    id: 'ni-dalradian-gold',
    regionId: 'northern-ireland',
    title: { tr: "Sperrin Dağları'nda Altın Madeni", en: "A Gold Mine in the Sperrins", de: "Eine Goldmine in den Sperrins" },
    description: { tr: "Tyrone'da Sperrin Dağları'nın eteğinde büyük bir altın madeni için kamu soruşturması açıldı, karar bekleniyor. Şirket iş ve yatırım vaat ediyor; köylüler derelerin, sığır otlaklarının ve sessiz vadinin kaybolmasından korkuyor.", en: "A public inquiry has been looking into a large gold mine at the foot of the Sperrin Mountains in Tyrone, and a decision is awaited. The company promises jobs and investment; villagers fear for the streams, the cattle pasture and the quiet valley.", de: "Eine große Goldmine am Fuß der Sperrin-Berge in Tyrone ist Gegenstand einer öffentlichen Untersuchung, die Entscheidung steht aus. Die Firma verspricht Jobs und Investitionen; Dorfbewohner fürchten um Bäche, Weiden und das stille Tal." },
    location: { provinces: ['Omagh'] },
    tags: { pollution: ['water', 'landuse', 'biodiversity'] },
    sources: [
      { label: "Department for Infrastructure NI: Dalradian goldmine public local inquiry overview", url: 'https://www.infrastructure-ni.gov.uk/articles/dalradian-goldmine-public-local-inquiry-overview', status: 'partly-verified' },
      { label: "Irish Times: public inquiry into controversial Tyrone gold mine reconvenes", url: 'https://www.irishtimes.com/ireland/2026/04/13/no-toxic-mining-public-inquiry-into-controversial-tyrone-gold-mine-reconvenes', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Madeni Reddet, Sperrin'i Doğa Turizmine Aç", en: "Refuse the Mine, Open the Sperrins to Nature Tourism", de: "Mine ablehnen, Sperrins für Naturtourismus öffnen" },
        effects: { budget: -40, happiness: +4, cleanliness: +12 },
        outcome: {
          what: { tr: "Maden reddedildi, yürüyüş yolları ve küçük konaklama yerleri için hibe açıldı. Şirket kararı mahkemeye taşıdı.", en: "The mine was refused and grants opened for walking trails and small guesthouses. The company took the decision to court.", de: "Die Mine wurde abgelehnt, für Wanderwege und kleine Pensionen gab es Zuschüsse. Die Firma zog vor Gericht." },
          why: { tr: "Bir maden sınırlı yıl çalışır, atık barajı ise sonsuza dek kalır. Vadinin kendisi başka bir geçim yolu olabilir.", en: "A mine runs for a limited number of years; its tailings dam stays forever. The valley itself can be another way to make a living.", de: "Eine Mine läuft begrenzte Jahre, ihr Absetzbecken bleibt für immer. Das Tal selbst kann eine andere Lebensgrundlage sein." }
        }
      },
      {
        text: { tr: "Sıkı Koşullarla Onayla, Teminat İste", en: "Approve with Strict Conditions and a Bond", de: "Mit strengen Auflagen und Sicherheitsleistung genehmigen" },
        dirty: false, // allowed only under strict terms
        effects: { budget: +50, happiness: -8, cleanliness: -4 },
        outcome: {
          what: { tr: "Maden, kapanış maliyetini önceden yatıran bir teminatla onaylandı. Vadide protestolar sürdü, şirket işe alım başlattı.", en: "The mine was approved with a bond paying for closure up front. Protests continued in the valley and the company began hiring.", de: "Die Mine wurde genehmigt, mit einer Sicherheit, die die Schließung vorab bezahlt. Im Tal gingen die Proteste weiter, die Firma begann einzustellen." },
          why: { tr: "Kapanış parası baştan alınmazsa ve şirket batarsa çukur kamuya kalır. Teminat bunu önler ama vadinin değişmesini önlemez.", en: "If closure money isn't taken up front and the company goes under, the public is left with the pit. A bond prevents that, but not the change to the valley.", de: "Wird das Geld für die Schließung nicht vorab genommen und die Firma geht pleite, bleibt die Grube bei der Allgemeinheit. Eine Sicherheit verhindert das, nicht aber die Veränderung des Tals." }
        }
      },
      {
        text: { tr: "Önce Sınırın Öbür Yanını Dinle", en: "Hear the Other Side of the Border First", de: "Erst die andere Seite der Grenze anhören" },
        effects: { budget: -20, happiness: +6, cleanliness: +4 },
        outcome: {
          what: { tr: "İrlanda hükümeti sürece dahil edildi, sınır ötesi çevre değerlendirmesi tamamlandı. Karar daha geç ama daha az itiraz alarak verilecek.", en: "The Irish government was brought into the process and the cross-border impact assessment completed. The decision will come later, but with fewer objections.", de: "Die irische Regierung wurde einbezogen, die grenzüberschreitende Umweltprüfung abgeschlossen. Die Entscheidung kommt später, aber mit weniger Einwänden." },
          why: { tr: "Dereler sınırı tanımaz; aşağı akıştaki ülkeye sormadan verilen karar mahkemede yeniden açılır.", en: "Streams do not recognise borders; a decision made without asking the country downstream gets reopened in court.", de: "Bäche kennen keine Grenzen; eine Entscheidung ohne das Land flussabwärts wird vor Gericht wieder aufgerollt." }
        }
      }
    ]
  },
  {
    id: 'ni-lough-neagh-sand',
    regionId: 'northern-ireland',
    title: { tr: "Lough Neagh'den Kum Çekiliyor", en: "Sand Dredged from Lough Neagh", de: "Sand aus dem Lough Neagh" },
    description: { tr: "Lough Neagh'in dibinden on yıllarca izinsiz kum çekildi; 2021'den beri izinle, yılda en çok 1,5 milyon ton. Göl kuş koruma alanı ve zaten yosunla boğuşuyor; inşaat sektörü ise bu kuma alışkın.", en: "Sand was dredged from the bed of Lough Neagh for decades without permission; since 2021 it has been permitted, at up to 1.5 million tonnes a year. The lake is protected for its birds and already struggles with algae, while builders have come to rely on the sand.", de: "Jahrzehntelang wurde ohne Genehmigung Sand vom Grund des Lough Neagh gebaggert; seit 2021 mit Genehmigung, bis zu 1,5 Millionen Tonnen im Jahr. Der See ist Vogelschutzgebiet und kämpft schon mit Algen, die Bauwirtschaft hat sich an den Sand gewöhnt." },
    location: { provinces: ['Antrim', 'Magherafelt', 'Craigavon'] },
    tags: { pollution: ['biodiversity', 'water'] },
    sources: [
      { label: "Friends of the Earth: government should have stopped sand-dredging at Lough Neagh", url: 'https://foe.co.uk/about/government-should-have-stopped-sanddredging-wildlife-jewel-lough-neagh', status: 'partly-verified' },
      { label: "Irish News: department insists Lough Neagh sand barge did not break rules (2026)", url: 'https://www.irishnews.com/news/northern-ireland/stormont-department-insists-lough-neagh-sand-barge-seen-operating-under-cover-of-darkness-did-not-break-rules-NB6GWUACVNFOTLXNTVF7EWF22Q/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Çekimi Azalt, Kışın Durdur", en: "Cut the Dredging, Stop It in Winter", de: "Baggern verringern, im Winter stoppen" },
        effects: { budget: -20, happiness: -6, cleanliness: +14 },
        outcome: {
          what: { tr: "Yıllık kota düşürüldü, kışlayan kuşların olduğu aylarda çalışma yasaklandı. Kum fiyatı yükseldi.", en: "The annual quota was lowered and work was banned in the months when birds overwinter. The price of sand went up.", de: "Die Jahresquote wurde gesenkt, in den Überwinterungsmonaten der Vögel ruhte die Arbeit. Der Sandpreis stieg." },
          why: { tr: "Mavnalar göl dibini ve suyu bulandırır, kuşların beslendiği yerleri bozar. Zamanı ve miktarı sınırlamak etkiyi en hassas dönemde keser.", en: "Barges churn the lake bed and cloud the water, spoiling the places birds feed. Limiting when and how much cuts the impact at the most sensitive time.", de: "Kähne wühlen den Seegrund auf und trüben das Wasser, wo die Vögel fressen. Zeit und Menge zu begrenzen kappt die Wirkung zur empfindlichsten Zeit." }
        }
      },
      {
        text: { tr: "Denetimi Sıkılaştır, Uydu Takibi Koy", en: "Tighten Enforcement with Satellite Tracking", de: "Kontrollen verschärfen, Satellitenortung" },
        effects: { budget: -30, happiness: +4, cleanliness: +6 },
        outcome: {
          what: { tr: "Her mavnaya izleme cihazı takıldı, izin dışı saatlerde çalışan ceza aldı. Toplam çekim aynı kaldı.", en: "Every barge got a tracker, and any working outside permitted hours was fined. The total dredged stayed the same.", de: "Jeder Kahn bekam einen Tracker, wer außerhalb der erlaubten Zeiten arbeitete, wurde bestraft. Die Gesamtmenge blieb gleich." },
          why: { tr: "Kural ancak izlenirse uygulanır; on yıllarca izinsiz çalışmanın sebebi denetimsizlikti. Ama izlemek, izin verilen miktarı sorgulamaz.", en: "A rule is enforced only if it is watched; decades of unpermitted work happened because nobody checked. But watching does not question the permitted amount.", de: "Eine Regel gilt nur, wenn sie überwacht wird; jahrzehntelang wurde ohne Genehmigung gearbeitet, weil niemand kontrollierte. Doch Überwachung stellt die erlaubte Menge nicht infrage." }
        }
      },
      {
        text: { tr: "İnşaatın Kuma İhtiyacı Var", en: "Construction Needs the Sand", de: "Der Bau braucht den Sand" },
        effects: { budget: +40, happiness: +4, cleanliness: -12 },
        outcome: {
          what: { tr: "Kota artırıldı, inşaat şirketleri rahatladı. Kışlayan kuğu ve dalgıç kuşlarının sayısı yeniden düştü.", en: "The quota was raised and builders relaxed. The numbers of overwintering swans and diving ducks fell again.", de: "Die Quote wurde erhöht, die Bauunternehmen atmeten auf. Die Zahl der überwinternden Schwäne und Tauchenten sank erneut." },
          why: { tr: "Göl zaten yosun ve kirlilik baskısı altında. Dibini kazımak, en zayıf anında ona bir yük daha bindirir.", en: "The lake is already under pressure from algae and pollution. Dredging its bed adds another load at its weakest moment.", de: "Der See steht schon durch Algen und Verschmutzung unter Druck. Seinen Grund auszubaggern belastet ihn im schwächsten Moment zusätzlich." }
        }
      }
    ]
  },
  // ---------------------------------------------------------------------------
  // Germany: sourced regional crises, three per region.
  // ---------------------------------------------------------------------------
  {
    id: 'nord-fehmarnbelt-reefs',
    regionId: 'nord',
    title: { tr: "Fehmarn Boğazı'ndaki Resifler", en: "The Reefs of the Fehmarn Belt", de: "Die Riffe im Fehmarnbelt" },
    description: { tr: "Almanya ile Danimarka'yı bağlayacak denizaltı tünelinin güzergâhında, dalgıçlar korunan taş resifler buldu. Mahkeme davaları reddetti; inşaat sürüyor, kaybolan resifler için başka yerde telafi alanı kararlaştırıldı.", en: "Divers found protected stone reefs on the route of the undersea tunnel that will link Germany and Denmark. The courts dismissed the lawsuits; construction continues, and a compensation area elsewhere has been settled on for the lost reefs.", de: "Auf der Trasse des Tunnels, der Deutschland und Dänemark verbinden soll, fanden Taucher geschützte Steinriffe. Die Gerichte wiesen die Klagen ab; der Bau läuft, als Ersatz für die Riffe ist eine Ausgleichsfläche anderswo festgelegt." },
    location: { provinces: ['Schleswig-Holstein'] },
    tags: { pollution: ['marine', 'biodiversity'] },
    sources: [
      { label: "LTO: BVerwG weist alle Klagen gegen Fehmarnbelttunnel ab", url: 'https://www.lto.de/recht/nachrichten/n/bverwg-9a7-19-fehmarnbelttunnel-klagen-abgewiesen-kein-verstoss-naturschutz', status: 'partly-verified' },
      { label: "taz: Bilder von Riffen im Fehmarnbelt", url: 'https://taz.de/Bilder-von-Riffen-im-Fehmarnbelt/!5704248/', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Güzergâhı Resiflerden Uzaklaştır", en: "Shift the Route Away from the Reefs", de: "Die Trasse an den Riffen vorbeiführen" },
        effects: { budget: -110, happiness: -4, cleanliness: +15 },
        outcome: {
          what: { tr: "Tünel elemanlarının yerleşeceği hendek resiflerin yanından geçecek şekilde kaydırıldı. Proje bir yıl gecikti, maliyet arttı.", en: "The trench for the tunnel elements was moved to pass beside the reefs. The project slipped a year and the cost rose.", de: "Der Graben für die Tunnelelemente wurde an den Riffen vorbeigeführt. Das Projekt verzögerte sich um ein Jahr, die Kosten stiegen." },
          why: { tr: "Taş resif binlerce yılda oluşur ve başka yere taşınamaz. Telafi alanı aynı canlıları kısa sürede geri getirmez.", en: "A stone reef forms over thousands of years and cannot be moved. A compensation area does not bring the same life back quickly.", de: "Ein Steinriff entsteht über Jahrtausende und lässt sich nicht verlegen. Eine Ausgleichsfläche bringt dasselbe Leben nicht schnell zurück." }
        }
      },
      {
        text: { tr: "Telafi Alanını Büyüt, Bulanıklığı Sınırla", en: "Enlarge the Compensation Area, Limit the Silt", de: "Ausgleichsfläche vergrößern, Trübung begrenzen" },
        effects: { budget: -50, happiness: +4, cleanliness: +6 },
        outcome: {
          what: { tr: "Başka bir noktaya iki kat büyüklükte yapay taş resif kuruldu, tarama sırasında bulanıklık sınırı kondu. Asıl resifler kayboldu.", en: "An artificial stone reef twice the size was built elsewhere, with a silt limit during dredging. The original reefs were lost.", de: "Anderswo entstand ein doppelt so großes künstliches Steinriff, beim Baggern galt eine Trübungsgrenze. Die ursprünglichen Riffe gingen verloren." },
          why: { tr: "Telafi kaybı kabul eder ve karşılığını başka yerde arar. Yapay resif zamanla canlanabilir ama aynı resif değildir.", en: "Compensation accepts the loss and looks for a replacement elsewhere. An artificial reef may come to life in time, but it is not the same reef.", de: "Ausgleich akzeptiert den Verlust und sucht anderswo Ersatz. Ein künstliches Riff kann mit der Zeit belebt werden, ist aber nicht dasselbe." }
        }
      },
      {
        text: { tr: "Mahkeme Onayladı, Programda Kal", en: "The Court Has Ruled, Stay on Schedule", de: "Das Gericht hat entschieden, im Zeitplan bleiben" },
        effects: { budget: +30, happiness: +2, cleanliness: -12 },
        outcome: {
          what: { tr: "İnşaat planlandığı gibi sürdü. Tarama bulutu boğazın balık yumurtlama alanlarına yayıldı.", en: "Construction went on as planned. The dredging plume spread over spawning grounds in the belt.", de: "Der Bau lief wie geplant. Die Baggerwolke breitete sich über Laichgebiete im Belt aus." },
          why: { tr: "Hukuka uygun olmak doğaya zararsız olmak demek değildir. Mahkeme yalnızca kuralın izin verdiği sınırı söyler.", en: "Being lawful is not the same as being harmless to nature. A court only says where the rules draw the line.", de: "Rechtmäßig heißt nicht naturverträglich. Ein Gericht sagt nur, wo die Regeln die Grenze ziehen." }
        }
      }
    ]
  },
  {
    id: 'nord-ruegen-lng',
    regionId: 'nord',
    seasons: [1, 2],
    title: { tr: "Rügen'de LNG Terminali", en: "The LNG Terminal on Rügen", de: "Das LNG-Terminal auf Rügen" },
    description: { tr: "Gaz krizinde Rügen adasının Mukran limanına hızla bir LNG terminali kuruldu. İlk yılında pek kullanılmadı, 2025 kışından beri yoğun çalışıyor. Tatil beldesi Binz gürültüden ve turizmin zarar görmesinden şikâyetçi.", en: "During the gas crisis an LNG terminal was rushed into the port of Mukran on Rügen. Hardly used in its first year, it has been busy since the winter of 2025. The resort of Binz complains about noise and harm to tourism.", de: "In der Gaskrise wurde im Hafen Mukran auf Rügen eilig ein LNG-Terminal errichtet. Im ersten Jahr kaum genutzt, läuft es seit dem Winter 2025 auf Hochtouren. Das Ostseebad Binz klagt über Lärm und Schaden für den Tourismus." },
    location: { provinces: ['Mecklenburg-Vorpommern'] },
    tags: { pollution: ['energy', 'noise', 'marine'] },
    sources: [
      { label: "Nordkurier: Eiseskälte frisst Gasspeicher leer, jetzt hilft dieses LNG-Terminal (2026)", url: 'https://www.nordkurier.de/regional/ruegen/eiseskaelte-frisst-gasspeicher-leer-jetzt-hilft-dieses-lng-terminal-an-der-ostsee-4256435', status: 'partly-verified' },
      { label: "DUH: Bilanz nach einem Jahr LNG-Terminal Rügen", url: 'https://www.duh.de/presse/pressemitteilungen/pressemitteilung/deutsche-umwelthilfe-zieht-bilanz-nach-einem-jahr-lng-terminal-ruegen-fossiles-projekt-mit-ansage-ge/', status: 'partly-verified' },
      { label: "Bundestag: Stellungnahme des Tourismusdirektors des Ostseebads Binz", url: 'https://www.bundestag.de/resource/blob/956390/8657fa2bd79d33bd3e3e9546c5151f6e/Stellungnahme_SV_Kai_Gardeja_Tourismusdirektor_Ostseebad_Binz.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Terminale Kapanış Tarihi Koy", en: "Set a Closing Date for the Terminal", de: "Ein Enddatum für das Terminal festlegen" },
        effects: { budget: -50, happiness: -2, cleanliness: +12 },
        outcome: {
          what: { tr: "Terminalin izni son kez, kısa süreyle uzatıldı; o gün gelince kapandı. Şirket tazminat istedi, Binz'de gürültü bitti, ama limanda çalışan onlarca kişi işini kaybetti.", en: "The terminal's permit was renewed one last time, for a short term, and then it closed. The company demanded compensation, and the noise in Binz ended, but dozens of port jobs went.", de: "Die Genehmigung wurde ein letztes Mal kurz verlängert, dann schloss das Terminal. Die Firma forderte Entschädigung, in Binz endete der Lärm, doch Dutzende Hafenjobs fielen weg." },
          why: { tr: "Acil durumda kurulan altyapı acil durum bitince de çalışmak ister. Tarih baştan konursa tüketim de ona göre azaltılabilir; konmazsa geçici olan kalıcı olur.", en: "Infrastructure built in an emergency wants to keep running after it ends. With a date set early, demand can be cut to match it; without one, the temporary becomes permanent.", de: "In der Not gebaute Infrastruktur will auch nach der Not weiterlaufen. Steht das Datum früh fest, lässt sich der Verbrauch danach senken; fehlt es, wird das Vorläufige dauerhaft." }
        }
      },
      {
        text: { tr: "Gürültü Sınırını Uygula, Kara Elektriği Zorunlu", en: "Enforce Noise Limits, Require Shore Power", de: "Lärmgrenzen durchsetzen, Landstrom vorschreiben" },
        effects: { budget: -40, happiness: +6, cleanliness: +5 },
        outcome: {
          what: { tr: "Gemiler limanda motor yerine kara elektriğiyle çalışmaya başladı, gürültü düştü. Terminal açık kaldı.", en: "Ships in port began running on shore power instead of engines, and the noise dropped. The terminal stayed open.", de: "Die Schiffe nutzten im Hafen Landstrom statt Motoren, der Lärm sank. Das Terminal blieb offen." },
          why: { tr: "Yüzer terminalin gürültüsü büyük ölçüde gemi jeneratörlerinden gelir. Kara elektriği komşuları rahatlatır, gazın iklim etkisine dokunmaz.", en: "Much of a floating terminal's noise comes from ship generators. Shore power relieves the neighbours but does not touch the gas's climate impact.", de: "Ein Großteil des Lärms schwimmender Terminals kommt von den Schiffsgeneratoren. Landstrom entlastet die Nachbarn, nicht aber das Klima." }
        }
      },
      {
        text: { tr: "Terminali Bölgesel Gaz Merkezi Yap", en: "Make It a Regional Gas Hub", de: "Zum regionalen Gasdrehkreuz ausbauen" },
        effects: { budget: +60, happiness: -10, cleanliness: -12 },
        outcome: {
          what: { tr: "Terminal genişletildi, Baltık ülkelerine gaz satışı arttı. Turizm meclisi yaz rezervasyonlarının düştüğünü açıkladı.", en: "The terminal was expanded and gas sales to Baltic countries grew. The tourism board reported falling summer bookings.", de: "Das Terminal wurde erweitert, der Gasverkauf in den Ostseeraum wuchs. Der Tourismusverband meldete sinkende Sommerbuchungen." },
          why: { tr: "Bir adanın ekonomisi temiz deniz ve sessiz kıyıya dayanıyorsa, sanayi limanı başka bir ekonomiyi onun yerine koyar.", en: "If an island's economy rests on clean sea and a quiet coast, an industrial port replaces it with a different economy.", de: "Lebt eine Insel von sauberem Meer und ruhiger Küste, ersetzt ein Industriehafen diese Wirtschaft durch eine andere." }
        }
      }
    ]
  },
  {
    id: 'nord-moorburg-hydrogen',
    regionId: 'nord',
    title: { tr: "Moorburg: Kömürden Hidrojene", en: "Moorburg: From Coal to Hydrogen", de: "Moorburg: Von Kohle zu Wasserstoff" },
    description: { tr: "Hamburg'daki Moorburg kömür santrali yalnız altı yıl çalıştıktan sonra kapandı; şehir alanı satın aldı. Yerine yeşil hidrojen üretecek bir elektrolizör yapılıyor, ama takvim iki yıl kaydı.", en: "Hamburg's Moorburg coal plant closed after running for only six years, and the city bought the site. An electrolyser to make green hydrogen is being built in its place, but the timetable has slipped by two years.", de: "Das Kohlekraftwerk Moorburg in Hamburg ging nach nur sechs Jahren vom Netz, die Stadt kaufte das Gelände. Dort entsteht ein Elektrolyseur für grünen Wasserstoff, doch der Zeitplan ist um zwei Jahre gerutscht." },
    location: { provinces: ['Hamburg'] },
    tags: { pollution: ['energy', 'air'] },
    sources: [
      { label: "ZfK: Moorburg bekommt 100-MW-Elektrolyseur", url: 'https://www.zfk.de/energie/gas/moorburg-bekommt-100-mw-elektrolyseur', status: 'partly-verified' },
      { label: "ZfK: Hamburg-Moorburg, Zweifel am Zeitplan für Wasserstoff-Produktionsanlage", url: 'https://www.zfk.de/energie/gas/hamburg-moorburg-zweifel-am-zeitplan-fuer-wasserstoff-produktionsanlage', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Elektrolizöre Kamu Desteğini Artır", en: "Increase Public Support for the Electrolyser", de: "Mehr öffentliche Förderung für den Elektrolyseur" },
        effects: { budget: -100, happiness: +2, cleanliness: +14 },
        outcome: {
          what: { tr: "Ek destekle inşaat hızlandı, ilk hidrojen limandaki çelik ve kimya müşterilerine gitti. Vergi mükellefleri faturanın büyüklüğünü sordu.", en: "Extra support sped up construction, and the first hydrogen went to steel and chemical customers at the port. Taxpayers asked about the size of the bill.", de: "Zusätzliche Förderung beschleunigte den Bau, der erste Wasserstoff ging an Stahl- und Chemiekunden im Hafen. Steuerzahler fragten nach der Höhe der Rechnung." },
          why: { tr: "Elektrikle doğrudan çalışamayan çelik ve kimya için yeşil hidrojen az sayıdaki seçenekten biridir. İlk tesisler pahalıdır; deneyim ucuzlatır.", en: "For steel and chemicals that cannot run directly on electricity, green hydrogen is one of few options. The first plants are expensive; experience makes them cheaper.", de: "Für Stahl und Chemie, die nicht direkt mit Strom laufen, ist grüner Wasserstoff eine der wenigen Optionen. Die ersten Anlagen sind teuer, Erfahrung macht sie billiger." }
        }
      },
      {
        text: { tr: "Alanı Isı Pompası ve Batarya İçin Kullan", en: "Use the Site for Heat Pumps and Batteries", de: "Gelände für Wärmepumpen und Batterien nutzen" },
        effects: { budget: -60, happiness: +6, cleanliness: +8 },
        outcome: {
          what: { tr: "Elbe suyundan ısı çeken büyük bir ısı pompası ve batarya parkı kuruldu. Hamburg'un uzaktan ısıtmasının bir kısmı kömürden kurtuldu.", en: "A large heat pump drawing heat from the Elbe and a battery park were built. Part of Hamburg's district heating moved off coal.", de: "Eine große Wärmepumpe, die der Elbe Wärme entzieht, und ein Batteriepark entstanden. Ein Teil der Hamburger Fernwärme kam von der Kohle los." },
          why: { tr: "Hidrojen değerli ama dönüşümde enerji kaybeder. Isıyı doğrudan elektrikle üretmek aynı elektriği daha verimli kullanır.", en: "Hydrogen is valuable but loses energy in conversion. Making heat directly from electricity uses the same power more efficiently.", de: "Wasserstoff ist wertvoll, verliert aber bei der Umwandlung Energie. Wärme direkt aus Strom zu erzeugen nutzt denselben Strom effizienter." }
        }
      },
      {
        text: { tr: "Alanı Konteyner Terminaline Ver", en: "Hand the Site to the Container Terminal", de: "Gelände dem Containerterminal überlassen" },
        effects: { budget: +70, happiness: +2, cleanliness: -10 },
        outcome: {
          what: { tr: "Alan konteyner deposuna dönüştü. Kamyon trafiği Wilhelmsburg'un sokaklarında arttı.", en: "The site became a container yard. Lorry traffic grew in the streets of Wilhelmsburg.", de: "Das Gelände wurde zum Containerlager. Der Lkw-Verkehr nahm in den Straßen von Wilhelmsburg zu." },
          why: { tr: "Kapanan santralin şebeke bağlantısı ve su hakkı, temiz enerji için nadir bulunan bir değerdir. Satmak o değeri bir kez harcar.", en: "A closed plant's grid connection and water rights are rare assets for clean energy. Selling them spends that value once.", de: "Netzanschluss und Wasserrechte eines stillgelegten Kraftwerks sind seltene Werte für saubere Energie. Ein Verkauf verbraucht sie einmalig." }
        }
      }
    ]
  },
  {
    id: 'ost-tesla-groundwater',
    regionId: 'ost',
    title: { tr: "Grünheide'de Fabrika ve Yeraltı Suyu", en: "The Factory and the Groundwater at Grünheide", de: "Fabrik und Grundwasser in Grünheide" },
    description: { tr: "Brandenburg'da su koruma alanının içine kurulan elektrikli araba fabrikası büyümek istiyor. Fabrika üretim suyunu artık geri kazanıyor ve su hakkının bir kısmını iade etti; kuru bölgede yaşayanlar yine de büyümenin yeraltı suyuna dokunmasından korkuyor. Fabrika binlerce iş getirdi.", en: "The electric car factory built inside a water protection area in Brandenburg wants to grow. It now recycles its process water and has handed back part of its quota, but people in this dry region still fear what expansion would do to the groundwater. The factory brought thousands of jobs.", de: "Die E-Auto-Fabrik, die in Brandenburg in einem Wasserschutzgebiet steht, will wachsen. Ihr Prozesswasser bereitet sie inzwischen auf, einen Teil ihrer Wassermenge gab sie zurück; in der trockenen Region fürchten viele trotzdem um das Grundwasser. Die Fabrik brachte Tausende Jobs." },
    location: { provinces: ['Brandenburg'] },
    tags: { pollution: ['groundwater', 'landuse'] },
    sources: [
      { label: "ZfK: Tesla unterschreibt Wasservertrag zu Recycling (2025)", url: 'https://www.zfk.de/wasser-abwasser/abwasser/tesla-unterschreibt-wasservertrag-zu-recycling', status: 'partly-verified' },
      { label: "ZfK: WSE lehnt Tesla-Bebauungsplan ab", url: 'https://www.zfk.de/wasser-abwasser/wasser/wse-lehnt-tesla-bebauungsplan-ab', status: 'partly-verified' },
      { label: "Heinrich-Böll-Stiftung: Fabrik im Wasserschutzgebiet, was wir aus dem Fall Tesla lernen sollten", url: 'https://www.boell.de/de/node/80903', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Genişlesin, Ama Tek Damla Fazla Su Almasın", en: "Let It Grow, Without One Drop More Water", de: "Wachsen ja, aber ohne einen Tropfen mehr Wasser" },
        effects: { budget: -30, happiness: +4, cleanliness: +10 },
        outcome: {
          what: { tr: "Yeni hatlar mevcut su hakkıyla ve daha çok geri kazanımla çalışacak, yağmur suyu sahada toprağa verilecek. Genişleme bir yıl gecikti.", en: "The new lines must run on the existing quota with more recycling, and rainwater has to soak away on site. The expansion slipped a year.", de: "Die neuen Linien müssen mit der bestehenden Menge und mehr Recycling auskommen, Regenwasser versickert auf dem Gelände. Die Erweiterung verzögerte sich um ein Jahr." },
          why: { tr: "Kuru bir bölgede yeni sanayinin suyu başka birinin musluğundan çıkar. Geri kazanım, büyümeyi suyu artırmadan mümkün kılar.", en: "In a dry region, new industry's water comes out of someone else's tap. Recycling makes growth possible without more water.", de: "In einer trockenen Region kommt das Wasser neuer Industrie aus dem Hahn anderer. Recycling ermöglicht Wachstum ohne mehr Wasser." }
        }
      },
      {
        text: { tr: "Su Koruma Alanında Yeni Yapı Yok", en: "No New Building in the Water Protection Area", de: "Keine neuen Bauten im Wasserschutzgebiet" },
        effects: { budget: -40, happiness: -8, cleanliness: +15 },
        outcome: {
          what: { tr: "Genişleme reddedildi; fabrika yeni hattını başka bir ülkeye kurmayı açıkladı. Yerel yönetim vergi kaybından yakındı.", en: "The expansion was refused; the factory announced its new line would go to another country. The local council lamented the lost tax.", de: "Die Erweiterung wurde abgelehnt; die Fabrik kündigte an, die neue Linie in einem anderen Land zu bauen. Die Gemeinde beklagte Steuerausfälle." },
          why: { tr: "Su koruma alanı, gelecekte içilecek suyun bugün korunduğu yerdir. Bir kez kirlenince temizlemek on yıllar alır.", en: "A water protection area is where tomorrow's drinking water is protected today. Once it is polluted, cleaning it takes decades.", de: "Ein Wasserschutzgebiet ist der Ort, an dem das Trinkwasser von morgen heute geschützt wird. Ist es einmal belastet, dauert die Reinigung Jahrzehnte." }
        }
      },
      {
        text: { tr: "İşler Önemli, Genişlemeyi Onayla", en: "Jobs Matter, Approve the Expansion", de: "Jobs zählen, Erweiterung genehmigen" },
        effects: { budget: +80, happiness: +4, cleanliness: -14 },
        outcome: {
          what: { tr: "Yeni hatlar onaylandı. Su birliği yeni konut bölgelerine su bağlantısı vermeyi durdurdu.", en: "The new lines were approved. The water association stopped connecting new housing estates.", de: "Die neuen Linien wurden genehmigt. Der Wasserverband stoppte Anschlüsse für neue Wohngebiete." },
          why: { tr: "Su miktarı sabitse, fabrikaya verilen her metreküp yeni konutlara ve tarlalara verilemeyen bir metreküptür.", en: "If the amount of water is fixed, every cubic metre given to the factory is one that cannot go to new homes and fields.", de: "Ist die Wassermenge begrenzt, fehlt jeder Kubikmeter für die Fabrik neuen Wohnungen und Feldern." }
        }
      }
    ]
  },
  {
    id: 'ost-oder-fish-kill',
    regionId: 'ost',
    seasons: [0],
    title: { tr: "Oder'de Balık Ölümleri", en: "Fish Dying in the Oder", de: "Fischsterben in der Oder" },
    description: { tr: "2022'nin sıcak ve sığ yazında Oder Nehri'nde yüzlerce ton balık öldü. Uzmanlar, nehre karışan tuzlu sanayi suyunun bir zehirli alg türünün patlamasını tetiklediğini söylüyor; alg nehirde hâlâ var ve yaz yaklaşıyor.", en: "In the hot, low-water summer of 2022, hundreds of tonnes of fish died in the Oder. Experts say salty industrial water reaching the river triggered a bloom of a toxic alga; the alga is still in the river and summer is coming.", de: "Im heißen Sommer 2022 starben bei Niedrigwasser in der Oder Hunderte Tonnen Fische. Fachleute sagen, salzhaltige Industrieabwässer hätten die Massenvermehrung einer giftigen Alge ausgelöst; die Alge ist noch im Fluss, und der Sommer naht." },
    location: { provinces: ['Brandenburg'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "Umweltbundesamt: Fischsterben in der Oder, Erkenntnisse und Handlungsoptionen", url: 'https://www.umweltbundesamt.de/themen/fischsterben-in-der-erkenntnisse-handlungsoptionen', status: 'partly-verified' },
      { label: "BMUV: FAQ zum Fischsterben in der Oder", url: 'https://www.bundesumweltministerium.de/service/fragen-und-antworten-faq/faq-zum-fischsterben-in-der-oder', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Polonya ile Ortak Tuz Deşarj Sınırı", en: "A Joint Salt Discharge Limit with Poland", de: "Gemeinsame Salzgrenze mit Polen" },
        effects: { budget: -40, happiness: +4, cleanliness: +14 },
        outcome: {
          what: { tr: "İki ülke düşük su dönemlerinde tuzlu deşarjı kısma konusunda anlaştı. Polonyalı madenler depolama havuzları yapmak zorunda kaldı.", en: "The two countries agreed to cut salty discharges during low water. Polish mines had to build storage ponds.", de: "Beide Länder vereinbarten, salzhaltige Einleitungen bei Niedrigwasser zu drosseln. Polnische Bergwerke mussten Speicherbecken bauen." },
          why: { tr: "Bu alg tatlı suda değil, tuzlu suda patlar. Kuraklıkta nehir azaldıkça aynı tuz daha yoğun hale gelir.", en: "This alga thrives in salty water, not fresh. In a drought the river shrinks and the same salt becomes more concentrated.", de: "Diese Alge gedeiht in salzigem, nicht in süßem Wasser. Bei Dürre schrumpft der Fluss, und dasselbe Salz wird konzentrierter." }
        }
      },
      {
        text: { tr: "Nehri Yeniden Doğallaştır, Kanal Projesini Durdur", en: "Renaturalise the River, Stop the Channel Works", de: "Fluss renaturieren, Ausbau stoppen" },
        effects: { budget: -70, happiness: -6, cleanliness: +20 },
        outcome: {
          what: { tr: "Nehri gemiler için derinleştirme çalışması durduruldu, taşkın ovaları yeniden açıldı. Nakliye şirketleri itiraz etti.", en: "Work to deepen the river for ships was stopped and floodplains were reopened. Shipping firms objected.", de: "Der Ausbau für die Schifffahrt wurde gestoppt, Auen wurden wieder angeschlossen. Schifffahrtsfirmen protestierten." },
          why: { tr: "Doğal kıyılar ve taşkın ovaları nehrin kendini temizleme gücüdür. Kanal gibi düzleştirilen nehir şoka daha dayanıksızdır.", en: "Natural banks and floodplains are a river's power to clean itself. A river straightened like a canal is less able to withstand a shock.", de: "Natürliche Ufer und Auen sind die Selbstreinigungskraft eines Flusses. Ein kanalartig begradigter Fluss verkraftet Schocks schlechter." }
        }
      },
      {
        text: { tr: "Erken Uyarı Kur, Ölü Balığı Hızla Topla", en: "Set Up Early Warning, Clear Dead Fish Fast", de: "Frühwarnung einrichten, tote Fische schnell bergen" },
        effects: { budget: -20, happiness: +6, cleanliness: -6 },
        outcome: {
          what: { tr: "Ölçüm istasyonları alg yoğunluğunu anlık izlemeye başladı, ekipler hazır bekledi. Bir sonraki sıcak yazda balıklar yine öldü, ama daha hızlı toplandı.", en: "Monitoring stations began tracking algae in real time and crews stood ready. In the next hot summer fish died again, but were cleared faster.", de: "Messstationen überwachten die Algen in Echtzeit, Teams standen bereit. Im nächsten heißen Sommer starben wieder Fische, wurden aber schneller geborgen." },
          why: { tr: "Uyarı sistemi zararı görmeyi kolaylaştırır, nedenini ortadan kaldırmaz. Tuz akmaya devam ettikçe alg her sıcak yazda geri gelir.", en: "A warning system makes the damage easier to see but does not remove the cause. As long as the salt keeps coming, the alga returns every hot summer.", de: "Ein Warnsystem macht den Schaden sichtbarer, beseitigt aber nicht die Ursache. Solange Salz zufließt, kehrt die Alge jeden heißen Sommer zurück." }
        }
      }
    ]
  },
  {
    id: 'ost-spree-ochre',
    regionId: 'ost',
    title: { tr: "Kahverengi Spree", en: "The Brown Spree", de: "Die braune Spree" },
    description: { tr: "Lusatia'da eski linyit ocaklarının içinden yeniden yükselen yeraltı suyu ve çalışan ocaklardan pompalanan su, Spree Nehri'ne demir ve sülfat taşıyor. Demir nehri pas rengine boyuyor ve Spreewald'ın kanallarında dibe çöküyor; sülfat ise Berlin'in içme suyu kaynaklarına kadar ulaşıyor.", en: "In Lusatia, groundwater rising again through old lignite pits, and water pumped from the active ones, carries iron and sulphate into the Spree. The iron stains the river rust-brown and settles in the canals of the Spreewald; the sulphate reaches as far as Berlin's drinking water sources.", de: "In der Lausitz trägt Grundwasser, das in alten Braunkohletagebauen wieder ansteigt, zusammen mit dem Pumpwasser der aktiven Gruben Eisen und Sulfat in die Spree. Das Eisen färbt den Fluss rostbraun und setzt sich in den Fließen des Spreewalds ab; das Sulfat reicht bis zu Berlins Trinkwasserquellen." },
    location: { provinces: ['Brandenburg', 'Sachsen'] },
    tags: { pollution: ['water', 'groundwater', 'biodiversity'] },
    sources: [
      { label: "LMBV: Lösungen für die Spree", url: 'https://lmbv.de/bergbaufolgen/verockerung-versalzung/loesungen-fuer-die-spree/', status: 'partly-verified' },
      { label: "Tagesspiegel: Mühe mit der braunen Brühe", url: 'https://www.tagesspiegel.de/potsdam/brandenburg/muhe-mit-der-braunen-bruhe-7102207.html', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Çalışan Ocaklara Arıtma Şartı, Eskilere Kamu Arıtması", en: "Treatment at Active Pits, Public Plants at Old Ones", de: "Reinigungspflicht für aktive Gruben, öffentliche Anlagen für alte" },
        effects: { budget: -40, happiness: -6, cleanliness: +15 },
        outcome: {
          what: { tr: "Çalışan ocak, pompaladığı suyu arıtmadan nehre veremez oldu; kapanmış ocakların suyunu eyaletler ve federal devlet arıttı. Maden şirketi kömürden daha erken çıkabileceğini söyledi.", en: "The active pits may no longer release pumped water untreated; at the closed ones, public money pays for treatment. The mining company said it might leave coal sooner.", de: "Die aktiven Gruben dürfen Pumpwasser nicht mehr ungereinigt einleiten; bei den stillgelegten zahlt die öffentliche Hand die Reinigung. Die Bergbaufirma sprach von einem früheren Kohleausstieg." },
          why: { tr: "Kirlilik ocaklardan geliyor; suyu kaynağında arıtılmazsa bedelini Spreewald'daki köyler ve Berlin'in su şirketi öder. Kapanmış ocağın faturası kamuya kalır, çünkü ödetecek işletmeci yoktur.", en: "The pollution comes from the pits; if it is not treated there, the Spreewald villages and Berlin's water company pay. The bill for closed pits falls to the public because no operator is left to send it to.", de: "Die Belastung stammt aus den Tagebauen; wird sie nicht dort gereinigt, zahlen die Spreewalddörfer und Berlins Wasserbetriebe. Die Rechnung für stillgelegte Gruben trägt die Allgemeinheit, weil kein Betreiber mehr da ist." }
        }
      },
      {
        text: { tr: "Spremberg Barajında Demiri Tut, Çamuru Temizle", en: "Trap the Iron at Spremberg Dam, Dredge the Sludge", de: "Eisen an der Talsperre Spremberg abfangen, Schlamm baggern" },
        effects: { budget: -70, happiness: +6, cleanliness: +8 },
        outcome: {
          what: { tr: "Baraj önüne çöktürme havuzları kuruldu, Spreewald'ın kanalları yeniden berrak akmaya başladı. Sülfat geçmeye devam etti.", en: "Settling ponds were built ahead of the dam, and the Spreewald canals ran clear again. The sulphate kept passing through.", de: "Vor der Talsperre entstanden Absetzbecken, die Fließe im Spreewald wurden wieder klar. Das Sulfat floss weiter durch." },
          why: { tr: "Demir hidroksit çöker ve tutulabilir; sülfat ise suda çözünür ve filtreyle kolay ayrılmaz. Görünen sorun çözülür, görünmeyen kalır.", en: "Iron hydroxide settles and can be caught; sulphate dissolves and is hard to filter out. The visible problem is solved, the invisible one remains.", de: "Eisenhydroxid setzt sich ab und lässt sich abfangen; Sulfat löst sich und ist schwer zu filtern. Das sichtbare Problem wird gelöst, das unsichtbare bleibt." }
        }
      },
      {
        text: { tr: "Kömür Bitince Kendiliğinden Geçer", en: "It Will Pass Once the Coal Ends", de: "Das erledigt sich mit dem Kohleende" },
        effects: { budget: +10, happiness: -4, cleanliness: -12 },
        outcome: {
          what: { tr: "Önlem alınmadı. Spreewald'da kano turları pas rengi suda devam etti, balıkçılar av kaybından yakındı.", en: "Nothing was done. Canoe tours in the Spreewald carried on in rust-coloured water, and fishers complained of smaller catches.", de: "Es geschah nichts. Kanutouren im Spreewald fuhren weiter durch rostbraunes Wasser, Fischer klagten über schlechtere Fänge." },
          why: { tr: "Ocaklar kapanınca pompalar durur ve yeraltı suyu yükselir; yükselen su eski ocak kayalarından daha çok demir söker. Sorun kömürle bitmez, bir süre büyür.", en: "When the pits close the pumps stop and groundwater rises, washing even more iron out of old mine spoil. The problem does not end with coal; for a while it grows.", de: "Schließen die Tagebaue, stoppen die Pumpen, das Grundwasser steigt und wäscht noch mehr Eisen aus den Kippen. Das Problem endet nicht mit der Kohle, es wächst eine Zeit lang." }
        }
      }
    ]
  },
  {
    id: 'bayern-gendorf-pfoa',
    regionId: 'bayern',
    title: { tr: "Altötting'in Suyunda PFOA", en: "PFOA in Altötting's Water", de: "PFOA im Wasser von Altötting" },
    description: { tr: "Gendorf kimya parkından yıllarca salınan PFOA, Altötting ilçesinin yeraltı suyuna karıştı. Bölge halkının kanında yüksek değerler ölçüldü; madde vücuttan yıllar içinde atılıyor ve topraktan hiç kaybolmuyor.", en: "PFOA released for years from the Gendorf chemical park has entered the groundwater of the Altötting district. High levels were measured in residents' blood; the substance leaves the body over years and never breaks down in the soil.", de: "Jahrelang aus dem Chemiepark Gendorf freigesetztes PFOA ist ins Grundwasser des Landkreises Altötting gelangt. Im Blut der Bewohner wurden erhöhte Werte gemessen; der Stoff wird über Jahre ausgeschieden und baut sich im Boden nie ab." },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['groundwater', 'soil', 'hazard'] },
    sources: [
      { label: "LfU Bayern: PFOA Gendorf, aktuelle Situation", url: 'https://www.lfu.bayern.de/altlasten/pfoa_gendorf/aktuelle_situation/index.htm', status: 'partly-verified' },
      { label: "LGL Bayern: Humanbiomonitoring Altötting", url: 'https://www.lgl.bayern.de/gesundheit/umweltbezogener_gesundheitsschutz/chemische_umweltfaktoren/perfluorierte_substanzen_altoetting_hbm.htm', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Tüm Kuyulara Aktif Karbon, Bedel Kimya Parkına", en: "Activated Carbon on Every Well, Paid by the Chemical Park", de: "Aktivkohle an allen Brunnen, der Chemiepark zahlt" },
        effects: { budget: -40, happiness: +8, cleanliness: +12 },
        outcome: {
          what: { tr: "İlçedeki tüm içme suyu kuyularına filtre kondu, masraf kimya parkına yüklendi. Kandaki değerler yavaş yavaş düşmeye başladı.", en: "Filters went on every drinking water well in the district, with the cost charged to the chemical park. Blood levels slowly began to fall.", de: "Alle Trinkwasserbrunnen im Landkreis bekamen Filter, die Kosten trug der Chemiepark. Die Blutwerte begannen langsam zu sinken." },
          why: { tr: "İçme suyu, PFOA'nın insana ulaştığı ana yoldur. O yolu kesmek, toprak temizlenemese bile vücuttaki yükü azaltır.", en: "Drinking water is the main way PFOA reaches people. Cutting that route lowers the body burden even if the soil cannot be cleaned.", de: "Trinkwasser ist der Hauptweg, auf dem PFOA den Menschen erreicht. Diesen Weg zu kappen senkt die Belastung, auch wenn der Boden nicht zu reinigen ist." }
        }
      },
      {
        text: { tr: "Tüm PFAS Salımını Yasakla, Kalan Toprağı Kazı", en: "Ban All PFAS Releases, Dig Out the Worst Soil", de: "Alle PFAS-Einleitungen verbieten, schlimmste Böden abtragen" },
        effects: { budget: -110, happiness: -6, cleanliness: +16 },
        outcome: {
          what: { tr: "PFOA'nın yerine geçen benzer maddelerin salımı da yasaklandı, en kirli tarlalar kazıldı. Kimya parkı iki üretim hattını kapattı.", en: "Releases of PFOA's look-alike replacements were banned too, and the worst fields were dug up. The chemical park closed two production lines.", de: "Auch die Ersatzstoffe für PFOA durften nicht mehr eingeleitet werden, die schlimmsten Felder wurden abgetragen. Der Chemiepark schloss zwei Produktionslinien." },
          why: { tr: "Yasaklanan bir PFAS'ın yerine çoğu zaman benzer yapıda başka bir PFAS gelir. Tek tek yasaklamak, sorunu bir sonraki maddeye taşır.", en: "A banned PFAS is often replaced by another with a similar structure. Banning them one at a time moves the problem on to the next substance.", de: "Ein verbotenes PFAS wird oft durch ein ähnliches ersetzt. Sie einzeln zu verbieten, verschiebt das Problem zum nächsten Stoff." }
        }
      },
      {
        text: { tr: "Değerler Düşüyor, Ek Önlem Gereksiz", en: "Levels Are Falling, No Further Action", de: "Die Werte sinken, keine weiteren Schritte" },
        effects: { budget: +10, happiness: -8, cleanliness: -8 },
        outcome: {
          what: { tr: "Mevcut filtrelerle yetinildi. Birkaç köydeki özel kuyuların hiç test edilmediği ortaya çıktı.", en: "The existing filters were deemed enough. It came out that private wells in several villages had never been tested.", de: "Man begnügte sich mit den vorhandenen Filtern. Dann zeigte sich, dass private Brunnen in mehreren Dörfern nie getestet worden waren." },
          why: { tr: "Kalıcı kimyasal topraktan yeraltı suyuna sızmayı sürdürür. Ortalama değer düşerken korumasız kalan noktalar en yüksek dozu alır.", en: "A persistent chemical keeps leaking from soil into groundwater. While the average falls, the unprotected spots get the highest doses.", de: "Ein langlebiger Stoff sickert weiter aus dem Boden ins Grundwasser. Während der Durchschnitt sinkt, bekommen die ungeschützten Stellen die höchsten Dosen." }
        }
      }
    ]
  },
  {
    id: 'bayern-bark-beetle-park',
    regionId: 'bayern',
    seasons: [1, 2],
    title: { tr: "Bavyera Ormanı'nda Ağaç Kabuğu Böceği", en: "Bark Beetles in the Bavarian Forest", de: "Borkenkäfer im Bayerischen Wald" },
    description: { tr: "Bavyera Ormanı Milli Parkı'nın çekirdek bölgesinde 'doğayı kendi haline bırak' ilkesi geçerli; kurak yazlarda böcekler ladinleri kurutuyor. Komşu orman sahipleri böceğin kendi ağaçlarına geçtiğini söylüyor ve çekirdek bölgenin küçültülmesini istiyor.", en: "In the core zone of the Bavarian Forest National Park the rule is 'let nature be nature'; in dry summers beetles kill the spruce. Neighbouring forest owners say the beetles spread to their trees and want the core zone shrunk.", de: "In der Kernzone des Nationalparks Bayerischer Wald gilt „Natur Natur sein lassen“; in trockenen Sommern töten Käfer die Fichten. Benachbarte Waldbesitzer sagen, die Käfer gingen auf ihre Bäume über, und wollen die Kernzone verkleinern." },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['biodiversity', 'landuse'] },
    sources: [
      { label: "Nationalpark Bayerischer Wald: Bericht Walddynamik 2014–2023", url: 'https://www.nationalpark-bayerischer-wald.bayern.de/service/downloads/doc/berichte/bericht_walddynamik_2014_2023.pdf', status: 'partly-verified' },
      { label: "BUND Naturschutz: Nein zur Verkleinerung der Naturzone", url: 'https://bund-naturschutz.de/fileadmin/Bilder_und_Dokumente/Presse_und_Aktuelles/2024/Wald/PM_053_24_Nationalpark_BayWald-nein_zur_Verkleinerung_der_Naturzone.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Çekirdeği Koru, Kenar Kuşağında Mücadeleyi Güçlendir", en: "Keep the Core, Fight Harder in the Buffer Belt", de: "Kernzone erhalten, im Randstreifen stärker bekämpfen" },
        effects: { budget: -60, happiness: +6, cleanliness: +10 },
        outcome: {
          what: { tr: "Çekirdek bölgeye dokunulmadı, parkın kenarındaki kuşakta istilalı ağaçlar hızla kesilip çıkarıldı. Komşu ormanlarda yayılma azaldı.", en: "The core zone was left alone, and infested trees in the park's border belt were felled and removed fast. Spread into neighbouring forests slowed.", de: "Die Kernzone blieb unberührt, im Randstreifen wurden befallene Bäume rasch gefällt und abtransportiert. Die Ausbreitung in Nachbarwälder nahm ab." },
          why: { tr: "Böceğe müdahale etmeyen çekirdekte ölü ağaçlardan yeni ve karışık bir orman doğuyor. Kenar kuşağı, bu doğal sürecin komşuya zarar vermemesini sağlar.", en: "In a core left to the beetles, a new mixed forest grows out of the dead trees. The border belt keeps that natural process from harming the neighbours.", de: "In einer Kernzone ohne Eingriffe wächst aus totem Holz ein neuer Mischwald. Der Randstreifen sorgt dafür, dass dieser natürliche Prozess den Nachbarn nicht schadet." }
        }
      },
      {
        text: { tr: "Çekirdeği Küçült, Böceğe Her Yerde Müdahale", en: "Shrink the Core, Fight Beetles Everywhere", de: "Kernzone verkleinern, Käfer überall bekämpfen" },
        effects: { budget: -40, happiness: +4, cleanliness: -10 },
        outcome: {
          what: { tr: "Çekirdek bölgenin bir kısmı yönetilen ormana çevrildi, büyük kesimler başladı. Kesilen alanlarda toprak açıkta kaldı.", en: "Part of the core zone became managed forest and large-scale felling began. In the cleared areas, the soil lay bare.", de: "Ein Teil der Kernzone wurde Wirtschaftswald, großflächige Fällungen begannen. Auf den Kahlflächen lag der Boden offen." },
          why: { tr: "Böcek salgınları en çok kuraklık ve fırtınadan sonra büyür; kesmek salgını durdurmaz, ormanı daha erken açar. Milli parkın değeri de müdahalesizliğindedir.", en: "Beetle outbreaks grow most after drought and storms; felling does not stop them, it just opens the forest sooner. A national park's value lies in being left alone.", de: "Käferausbrüche wachsen vor allem nach Dürre und Sturm; Fällen stoppt sie nicht, es öffnet den Wald nur früher. Der Wert eines Nationalparks liegt im Nichteingreifen." }
        }
      },
      {
        text: { tr: "Komşu Orman Sahiplerine Tazminat ve Karma Ağaçlandırma", en: "Compensate Neighbours and Help Them Plant Mixed Forest", de: "Nachbarn entschädigen und Mischwald fördern" },
        effects: { budget: -90, happiness: +8, cleanliness: +6 },
        outcome: {
          what: { tr: "Zarar gören orman sahiplerine ödeme yapıldı, ladin yerine kayın ve köknar dikimi desteklendi. Tartışma yatıştı.", en: "Forest owners who suffered losses were paid, and planting beech and fir in place of spruce was supported. The dispute calmed down.", de: "Geschädigte Waldbesitzer wurden entschädigt, Buche und Tanne statt Fichte gefördert. Der Streit legte sich." },
          why: { tr: "Tek tür ladin ormanı böcek için masa kurmaktır. Karma orman bir sonraki salgına daha dayanıklıdır.", en: "A spruce monoculture lays the table for the beetles. A mixed forest holds up better against the next outbreak.", de: "Eine Fichtenmonokultur deckt den Käfern den Tisch. Ein Mischwald hält dem nächsten Ausbruch besser stand." }
        }
      }
    ]
  },
  {
    id: 'bayern-riedberger-horn',
    regionId: 'bayern',
    seasons: [3, 0],
    title: { tr: "Riedberger Horn'da Kayak Bağlantısı", en: "A Ski Link on the Riedberger Horn", de: "Die Skischaukel am Riedberger Horn" },
    description: { tr: "Allgäu'da iki kayak merkezini birleştirecek teleferik için dağın bir kısmı Alp Planı'nın en sıkı koruma bölgesinden çıkarılmıştı. Koruma örgütlerinin protestosundan sonra karar geri alındı. Bazı işletmeciler konuyu yeniden açmak istiyor; kar ise her kış biraz daha az.", en: "To build a lift linking two ski areas in the Allgäu, part of the mountain had been taken out of the strictest zone of the Alpine Plan. After protests by conservation groups the decision was reversed. Some operators would like to reopen the question, while the snow gets thinner each winter.", de: "Für eine Bahn zwischen zwei Skigebieten im Allgäu wurde ein Teil des Berges aus der strengsten Zone des Alpenplans genommen. Nach Protesten der Naturschutzverbände wurde das zurückgenommen. Manche Betreiber würden die Frage gern neu stellen, doch der Schnee wird jeden Winter weniger." },
    location: { provinces: ['Bayern'] },
    tags: { pollution: ['biodiversity', 'landuse'] },
    sources: [
      { label: "Deutscher Alpenverein: Keine Skischaukel am Riedberger Horn", url: 'https://www.alpenverein.de/verband/natur-und-klima/natur/naturschutzverfahren-und-raumordnung/keine-erschliessung-am-riedberger-horn', status: 'partly-verified' },
      { label: "Abendzeitung: Kabinett macht Alpenplan-Änderung rückgängig", url: 'https://www.abendzeitung-muenchen.de/bayern/kabinett-macht-alpenplan-aenderung-rueckgaengig-art-657446', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Koruma Bölgesine Dokunma, Dört Mevsim Turizmi", en: "Leave the Zone Alone, Build Four-Season Tourism", de: "Schutzzone lassen, Ganzjahrestourismus aufbauen" },
        effects: { budget: -40, happiness: +2, cleanliness: +12 },
        outcome: {
          what: { tr: "Yürüyüş, bisiklet ve kış kar ayakkabısı rotaları için destek verildi. Kayak işletmecileri kış gelirinin düştüğünü söyledi.", en: "Support went into hiking, cycling and winter snowshoe routes. The lift operators said winter income had dropped.", de: "Gefördert wurden Wander-, Rad- und Schneeschuhrouten. Die Bergbahnbetreiber meldeten sinkende Wintereinnahmen." },
          why: { tr: "Alp Planı'nın C bölgesi, teleferik ve pistin yasak olduğu sessiz dağdır. Kar azaldıkça yeni pist yatırımı da gittikçe daha kısa sezona hizmet eder.", en: "Zone C of the Alpine Plan is the quiet mountain where lifts and pistes are banned. As snow declines, a new piste serves ever shorter seasons.", de: "Zone C des Alpenplans ist der ruhige Berg, an dem Bahnen und Pisten verboten sind. Mit schwindendem Schnee bedient eine neue Piste immer kürzere Saisons." }
        }
      },
      {
        text: { tr: "Bağlantıyı Yap, Yapay Karla Güvenceye Al", en: "Build the Link and Secure It with Snowmaking", de: "Die Verbindung bauen und mit Kunstschnee absichern" },
        effects: { budget: +40, happiness: +6, cleanliness: -15 },
        outcome: {
          what: { tr: "Teleferik ve kar makineleri kuruldu, bir göl su deposu olarak kazıldı. Kara orman tavuğunun yaşam alanı ikiye bölündü.", en: "The lift and snow cannons went in, and a reservoir was dug for water. The black grouse's habitat was cut in two.", de: "Bahn und Schneekanonen kamen, ein Speicherteich wurde ausgehoben. Der Lebensraum des Birkhuhns wurde zerschnitten." },
          why: { tr: "Yapay kar su ve enerji ister; ısınan iklimde her yıl daha pahalı hale gelir. Koruma bölgesindeki kayıp ise geri getirilemez.", en: "Artificial snow needs water and energy, and gets more expensive each year as the climate warms. The loss in the protected zone cannot be undone.", de: "Kunstschnee braucht Wasser und Energie und wird mit dem Klima jedes Jahr teurer. Der Verlust in der Schutzzone ist nicht umkehrbar." }
        }
      },
      {
        text: { tr: "Mevcut Kayak Alanlarını Yenile", en: "Modernise the Existing Ski Areas", de: "Bestehende Skigebiete modernisieren" },
        effects: { budget: -70, happiness: +6, cleanliness: -4 },
        outcome: {
          what: { tr: "İki merkezin eski teleferikleri yenilendi, aralarına otobüs servisi kondu. Koruma bölgesi aynı kaldı, yapay kar kullanımı arttı.", en: "The two areas' old lifts were renewed and a bus service linked them. The protected zone stayed the same; snowmaking increased.", de: "Die alten Bahnen beider Gebiete wurden erneuert, ein Bus verband sie. Die Schutzzone blieb, der Kunstschnee nahm zu." },
          why: { tr: "Otobüs, dağın üstünden değil yanından bağlantı kurar. Ama kayağa yapılan her yatırım, azalan kara karşı bir bahistir.", en: "A bus links the areas round the mountain, not over it. But every investment in skiing is a bet against shrinking snow.", de: "Ein Bus verbindet die Gebiete um den Berg herum, nicht darüber. Doch jede Investition ins Skifahren ist eine Wette gegen den schwindenden Schnee." }
        }
      }
    ]
  },
  {
    id: 'bw-rastatt-pfc-fields',
    regionId: 'badenwuerttemberg',
    title: { tr: "Rastatt'ın Zehirli Tarlaları", en: "The Poisoned Fields of Rastatt", de: "Die vergifteten Felder von Rastatt" },
    description: { tr: "Rastatt ve Baden-Baden çevresinde yıllar önce kâğıt atığı karıştırılmış kompost tarlalara gübre diye serildi. Bugün bin hektardan fazla toprak ve büyük bir yeraltı suyu kütlesi kalıcı PFC ile kirli; çiftçiler ne ekebileceklerini bilmiyor.", en: "Years ago, compost mixed with paper-industry waste was spread on fields around Rastatt and Baden-Baden as fertiliser. Today more than a thousand hectares of soil and a large body of groundwater are contaminated with persistent PFC; farmers don't know what they can grow.", de: "Vor Jahren wurde rund um Rastatt und Baden-Baden mit Papierschlamm versetzter Kompost als Dünger ausgebracht. Heute sind über tausend Hektar Boden und ein großer Grundwasserkörper mit langlebigen PFC belastet; die Bauern wissen nicht, was sie anbauen dürfen." },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['soil', 'groundwater', 'hazard'] },
    sources: [
      { label: "Regierungspräsidium Karlsruhe: PFC-Problematik Mittelbaden und Mannheim", url: 'https://rp.baden-wuerttemberg.de/rpk/abt5/ref52/stabsstelle-pfas/pfc-problematik-mittelbaden-mannheim/', status: 'partly-verified' },
      { label: "ZfK: Rastatt, PFC-Umweltskandal und kein Ende", url: 'https://www.zfk.de/wasser-abwasser/wasser/rastatt-pfc-umweltskandal-und-kein-ende', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Su İşletmelerine Filtre, Çiftçiye Ürün Danışmanlığı", en: "Filters for Waterworks, Crop Advice for Farmers", de: "Filter für Wasserwerke, Anbauberatung für Bauern" },
        effects: { budget: -90, happiness: +8, cleanliness: +10 },
        outcome: {
          what: { tr: "Su işletmeleri aktif karbon filtreleri kurdu, çiftçilere PFC'yi az alan ürünler önerildi. Toprak kirli kaldı ama sofraya gelen azaldı.", en: "Waterworks installed activated carbon filters and farmers were advised on crops that take up little PFC. The soil stayed contaminated, but less reached the table.", de: "Wasserwerke bauten Aktivkohlefilter, Bauern wurden zu Kulturen beraten, die wenig PFC aufnehmen. Der Boden blieb belastet, auf den Teller kam weniger." },
          why: { tr: "Bin hektar toprağı kazımak mümkün değil. Kirliliğin insana ulaştığı yolları kesmek, kaynağı temizleyemediğin yerde yapılabilecek en iyi şeydir.", en: "Digging up a thousand hectares is not possible. Cutting the routes by which the pollution reaches people is the best you can do where the source cannot be cleaned.", de: "Tausend Hektar auszugraben ist unmöglich. Die Wege zu kappen, auf denen die Belastung den Menschen erreicht, ist das Beste, wo die Quelle nicht zu reinigen ist." }
        }
      },
      {
        text: { tr: "Sorumluları Mahkemede Sonuna Kadar Takip Et", en: "Pursue Those Responsible Through the Courts", de: "Verantwortliche vor Gericht bis zum Ende verfolgen" },
        effects: { budget: -30, happiness: +4, cleanliness: +5 },
        outcome: {
          what: { tr: "Kompost firması ve kâğıt fabrikalarına dava açıldı. Dava yıllarca sürdü; para geldiğinde arıtmanın çoğu çoktan kamu kasasından ödenmişti.", en: "The compost firm and paper mills were sued. The case ran for years; by the time money came, most of the treatment had long been paid from public funds.", de: "Die Kompostfirma und Papierfabriken wurden verklagt. Das Verfahren dauerte Jahre; als Geld kam, war die Reinigung längst aus öffentlichen Mitteln bezahlt." },
          why: { tr: "Atığı ucuza kurtarmanın kârı birkaç firmanın, temizliğin bedeli herkesindir. Dava bu dengesizliği düzeltmeye çalışır ama yavaştır.", en: "The profit from cheaply getting rid of waste went to a few firms; the cost of cleaning up falls on everyone. A lawsuit tries to fix that imbalance, slowly.", de: "Der Gewinn aus billiger Abfallentsorgung ging an wenige Firmen, die Kosten der Reinigung tragen alle. Eine Klage versucht das auszugleichen, aber langsam." }
        }
      },
      {
        text: { tr: "Tarlaları Kamulaştır, Güneş Paneli Kur", en: "Buy Up the Worst Fields and Put Solar on Them", de: "Die schlimmsten Felder kaufen und mit Solar bebauen" },
        effects: { budget: -60, happiness: -4, cleanliness: +12 },
        outcome: {
          what: { tr: "En kirli tarlalar satın alındı, üzerine güneş paneli kuruldu. Çiftçilik yapan aileler kuşaklardır işledikleri topraktan ayrıldı.", en: "The worst fields were bought and covered with solar panels. Farming families left land they had worked for generations.", de: "Die schlimmsten Felder wurden gekauft und mit Solarmodulen bebaut. Bauernfamilien verließen Land, das sie seit Generationen bewirtschaftet hatten." },
          why: { tr: "Kirli toprağı gıda üretiminden çıkarmak zincirdeki en tehlikeli halkayı keser. Yeraltına sızma ise panelin altında da sürer.", en: "Taking contaminated land out of food production cuts the most dangerous link in the chain. Seepage into groundwater carries on under the panels too.", de: "Belasteten Boden aus der Lebensmittelproduktion zu nehmen kappt das gefährlichste Glied. Das Versickern ins Grundwasser geht unter den Modulen weiter." }
        }
      }
    ]
  },
  {
    id: 'bw-altdorfer-wald-gravel',
    regionId: 'badenwuerttemberg',
    title: { tr: "Altdorfer Ormanı'nda Çakıl Ocağı", en: "A Gravel Pit in the Altdorfer Wald", de: "Kiesabbau im Altdorfer Wald" },
    description: { tr: "Yukarı Suabya'daki Altdorfer Ormanı'nda bölge planı yeni bir çakıl ocağına izin verdi. Ormanın altındaki kaynaklar on binden fazla kişinin içme suyu; aktivistler ağaç evler kurdu, inşaat sektörü çakılsız kalmaktan korkuyor.", en: "The regional plan has opened a new gravel pit in the Altdorfer Wald in Upper Swabia. The springs beneath the forest supply drinking water to more than ten thousand people; activists built tree houses, while builders fear running out of gravel.", de: "Der Regionalplan erlaubt im Altdorfer Wald in Oberschwaben eine neue Kiesgrube. Die Quellen unter dem Wald versorgen über zehntausend Menschen mit Trinkwasser; Aktivisten bauten Baumhäuser, die Bauwirtschaft fürchtet um ihren Kies." },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['groundwater', 'landuse', 'biodiversity'] },
    sources: [
      { label: "Schwäbische: Das ist der Stand beim Kiesabbau im Altdorfer Wald", url: 'https://www.schwaebische.de/regional/oberschwaben/vogt/das-ist-der-stand-beim-kiesabbau-im-altdorfer-wald-1676639', status: 'partly-verified' },
      { label: "Schwäbische: Naturschutzverbände wenden sich gegen Kiesabbau", url: 'https://www.schwaebische.de/regional/oberschwaben/vogt/naturschutzverbaende-wenden-sich-gegen-kiesabbau-340222', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Ocağı İptal Et, Geri Dönüştürülmüş Çakılı Zorunlu Kıl", en: "Cancel the Pit, Require Recycled Aggregate", de: "Grube streichen, Recyclingkies vorschreiben" },
        effects: { budget: -40, happiness: -4, cleanliness: +14 },
        outcome: {
          what: { tr: "Ocak bölge planından çıkarıldı, kamu inşaatlarında yıkım molozundan çakıl kullanımı zorunlu oldu. Çakıl fiyatı arttı.", en: "The pit was taken out of the regional plan and public building had to use aggregate from demolition rubble. Gravel prices rose.", de: "Die Grube flog aus dem Regionalplan, öffentliche Bauten mussten Recyclingkies aus Bauschutt nutzen. Der Kiespreis stieg." },
          why: { tr: "Çakıl tabakası yeraltı suyunun süzgecidir; kazınca su kirliliğe karşı korumasız kalır. Molozdan çakıl talebi azaltır.", en: "Gravel layers are the groundwater's filter; dig them out and the water is left unprotected against pollution. Recycled aggregate reduces the demand.", de: "Kiesschichten sind der Filter des Grundwassers; trägt man sie ab, ist das Wasser ungeschützt. Recyclingkies senkt die Nachfrage." }
        }
      },
      {
        text: { tr: "Hidrojeolojik İnceleme Bitene Kadar Beklet", en: "Hold It Until a Hydrogeology Study Is Done", de: "Bis zum hydrogeologischen Gutachten aussetzen" },
        effects: { budget: -20, happiness: +6, cleanliness: +6 },
        outcome: {
          what: { tr: "Bağımsız bir inceleme kaynakların havzasını haritaladı. Ocağın küçük bir kısmı izinli kaldı, kaynağa yakın taraf koruma altına alındı.", en: "An independent study mapped the springs' catchment. A small part of the pit stayed permitted; the side near the springs was protected.", de: "Ein unabhängiges Gutachten kartierte das Einzugsgebiet der Quellen. Ein kleiner Teil der Grube blieb genehmigt, die quellnahe Seite wurde geschützt." },
          why: { tr: "Bir kaynağın suyunu nereden aldığını bilmeden üstünü kazmak, sonucunu görmeden karar vermektir. İnceleme, kazının sınırını bilgiyle çizer.", en: "Digging above a spring without knowing where its water comes from means deciding without seeing the outcome. A study draws the line with knowledge.", de: "Über einer Quelle zu graben, ohne zu wissen, woher ihr Wasser kommt, heißt entscheiden, ohne die Folgen zu kennen. Ein Gutachten zieht die Grenze mit Wissen." }
        }
      },
      {
        text: { tr: "Ocağı Aç, Kampı Boşalt", en: "Open the Pit, Clear the Camp", de: "Grube öffnen, Camp räumen" },
        effects: { budget: +50, happiness: -8, cleanliness: -14 },
        outcome: {
          what: { tr: "Polis ağaç ev kampını boşalttı, kesim başladı. Yakındaki iki belediye su kalitesi için dava açtı.", en: "Police cleared the tree-house camp and felling began. Two nearby municipalities sued over water quality.", de: "Die Polizei räumte das Baumhauscamp, die Rodung begann. Zwei Nachbargemeinden klagten wegen der Wasserqualität." },
          why: { tr: "Çakılın yerel olması taşıma salımını azaltır, bu doğru. Ama içme suyunun üstündeki ormanı kazmanın bedeli taşıma tasarrufundan büyüktür.", en: "Local gravel does cut transport emissions, that is true. But the cost of digging up the forest above the drinking water is larger than the transport savings.", de: "Lokaler Kies spart tatsächlich Transportemissionen. Doch den Wald über dem Trinkwasser abzugraben kostet mehr, als der Transport spart." }
        }
      }
    ]
  },
  {
    id: 'bw-quagga-mussel',
    regionId: 'badenwuerttemberg',
    title: { tr: "Konstanz Gölü'nde Quagga Midyesi", en: "Quagga Mussels in Lake Constance", de: "Die Quagga-Muschel im Bodensee" },
    description: { tr: "Milyonlarca kişiye içme suyu veren Konstanz Gölü'ne istilacı quagga midyesi yerleşti. Larvalar su alma borularına girip içeride büyüyor; su şirketleri milyonları bulabilecek bir masraf bekliyor. Teknelerle yayıldığı düşünülüyor.", en: "The invasive quagga mussel has settled in Lake Constance, which supplies drinking water to millions. Its larvae get into the intake pipes and grow inside; water companies expect costs that could run into millions. Boats are thought to spread it.", de: "Die invasive Quagga-Muschel hat sich im Bodensee breitgemacht, der Millionen mit Trinkwasser versorgt. Ihre Larven gelangen in die Entnahmeleitungen und wachsen darin; die Wasserversorger rechnen mit Kosten bis in die Millionen. Boote gelten als Verbreiter." },
    location: { provinces: ['Baden-Württemberg'] },
    tags: { pollution: ['water', 'biodiversity'] },
    sources: [
      { label: "ZfK: Wasserwerke am Bodensee kämpfen gegen Quagga-Muschel", url: 'https://www.zfk.de/wasser-abwasser/wasserwerke-am-bodensee-kaempfen-gegen-quagga-muschel', status: 'partly-verified' },
      { label: "Eawag: Quagga- und Zebramuschel", url: 'https://eawag.ch/fileadmin/Domain1/Infoportal/fokus/quaggamuschel/quagga_zebra_d.pdf', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Su Alımına Ultrafiltrasyon Kur", en: "Install Ultrafiltration at the Intakes", de: "Ultrafiltration an der Entnahme bauen" },
        effects: { budget: -120, happiness: -2, cleanliness: +12 },
        outcome: {
          what: { tr: "Yeni arıtma kademesi larvaları, algleri ve mikropları tutmaya başladı. Su faturası arttı, borulardaki temizlik ihtiyacı azaldı.", en: "A new treatment stage began catching larvae, algae and microbes. Water bills rose and the need to clean pipes fell.", de: "Eine neue Aufbereitungsstufe hält Larven, Algen und Keime zurück. Die Wasserrechnung stieg, das Reinigen der Leitungen wurde seltener nötig." },
          why: { tr: "Midye gölden çıkarılamaz; onunla yaşamayı öğrenmek gerekir. Suyu alırken larvayı tutmak, borunun içindeki istilayı önler.", en: "The mussel cannot be removed from the lake; you have to learn to live with it. Catching the larvae at the intake prevents the invasion inside the pipes.", de: "Die Muschel lässt sich nicht aus dem See entfernen; man muss mit ihr leben. Larven an der Entnahme abzufangen verhindert den Befall der Leitungen." }
        }
      },
      {
        text: { tr: "Bütün Göllerde Tekne Yıkama Zorunluluğu", en: "Mandatory Boat Cleaning for Every Lake", de: "Bootsreinigungspflicht für alle Seen" },
        effects: { budget: -30, happiness: -6, cleanliness: +10 },
        outcome: {
          what: { tr: "Başka bir göle geçen her tekne yıkama istasyonuna uğramak zorunda kaldı. Yelkenciler kuyruklardan şikâyet etti; yakındaki küçük göller temiz kaldı.", en: "Every boat moving to another lake had to stop at a cleaning station. Sailors complained about the queues; the small lakes nearby stayed free of the mussel.", de: "Jedes Boot, das den See wechselt, muss an eine Reinigungsstation. Segler klagten über Warteschlangen; die kleinen Seen in der Nähe blieben muschelfrei." },
          why: { tr: "İstilacı türler en çok tekne gövdesi ve balast suyuyla taşınır. Yayılmayı durdurmak, henüz istila edilmemiş gölleri korumanın tek yoludur.", en: "Invasive species travel mostly on hulls and in bilge water. Stopping the spread is the only way to protect lakes not yet invaded.", de: "Invasive Arten reisen vor allem an Bootsrümpfen und im Bilgenwasser. Die Ausbreitung zu stoppen ist der einzige Schutz für noch freie Seen." }
        }
      },
      {
        text: { tr: "Boruları Daha Sık Temizle, Bu Kadar", en: "Just Clean the Pipes More Often", de: "Einfach die Leitungen öfter reinigen" },
        effects: { budget: -20, happiness: +4, cleanliness: -8 },
        outcome: {
          what: { tr: "Dalgıçlar her yıl daha sık iniş yaptı. Midye kütlesi gölün dibinde büyümeye devam etti, yerli midye türleri azaldı.", en: "Divers went down more often each year. The mussel mass kept growing on the lake bed, and native mussel species declined.", de: "Taucher stiegen jedes Jahr öfter hinab. Die Muschelmasse wuchs am Seegrund weiter, heimische Muscheln gingen zurück." },
          why: { tr: "Temizlik belirtiyi geçici olarak kaldırır, yük her yıl artar. Göldeki besinleri tüketen midye ekosistemi de değiştirir.", en: "Cleaning removes the symptom for a while, and the load grows every year. A mussel that strips the lake's food also changes the ecosystem.", de: "Reinigen beseitigt das Symptom kurzzeitig, die Last wächst jedes Jahr. Eine Muschel, die dem See die Nahrung entzieht, verändert auch das Ökosystem." }
        }
      }
    ]
  },
  {
    id: 'rheinmain-dannenroeder-forest',
    regionId: 'rheinmain',
    seasons: [2, 3],
    title: { tr: "Dannenröder Ormanı'ndan Otoyol", en: "A Motorway Through the Dannenröder Forest", de: "Eine Autobahn durch den Dannenröder Forst" },
    description: { tr: "Hessen'de 2020 sonbaharı: A49 otoyolunun yeni bölümü için su koruma alanındaki yaşlı bir orman kesilecek. Plan yıllar önce onaylanmıştı; ağaç evlerdeki aktivistler, iş dünyası ve trafikten bıkan köyler karşı karşıya. O günün kararı bugün sizin.", en: "Hesse, autumn 2020: old forest in a water protection area is to be cleared for a new section of the A49 motorway. The plan was approved years earlier; activists in tree houses, business, and villages tired of traffic face each other. That day's decision is now yours.", de: "Hessen, Herbst 2020: Für einen neuen Abschnitt der A 49 soll alter Wald in einem Wasserschutzgebiet gerodet werden. Der Plan wurde vor Jahren genehmigt; Aktivisten in Baumhäusern, Wirtschaft und verkehrsgeplagte Dörfer stehen sich gegenüber. Die Entscheidung von damals liegt heute bei Ihnen." },
    location: { provinces: ['Hessen'] },
    tags: { pollution: ['landuse', 'groundwater', 'biodiversity'] },
    sources: [
      { label: "hessenschau: Freie Fahrt auf umstrittenem letzten A49-Abschnitt (2025)", url: 'https://www.hessenschau.de/wirtschaft/freie-fahrt-auf-umstrittenem-letzten-a49-abschnitt-v5,a49-eroeffnung-100.html', status: 'partly-verified' },
      { label: "bpb: Proteste gegen den Bau der A 49 in Hessen", url: 'https://www.bpb.de/lernen/filmbildung/autobahn/547594/proteste-gegen-den-bau-der-a-49-in-hessen/', status: 'partly-verified' },
      { label: "hessenschau: Rodungen im Dannenröder Forst beendet", url: 'https://www.hessenschau.de/gesellschaft/letztes-baumhaus-im-dannenroeder-forst-von-der-polizei-geraeumt,danni-raeumung-beendet-100.html', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Planı Durdur, Parayı Demiryoluna Aktar", en: "Stop the Plan, Move the Money to Rail", de: "Plan stoppen, Geld in die Schiene" },
        effects: { budget: -60, happiness: -6, cleanliness: +15 },
        outcome: {
          what: { tr: "Otoyol bölümü yeniden değerlendirmeye alındı, bölgeye yük treni hattı için yatırım yapıldı. Yol bekleyen köyler trafiğin içinden geçmeye devam etti.", en: "The motorway section went back for review and money went into a freight rail line. Villages waiting for the road kept having traffic through their centres.", de: "Der Abschnitt wurde neu bewertet, Geld floss in eine Güterbahnlinie. Die Dörfer, die auf die Straße warteten, behielten den Durchgangsverkehr." },
          why: { tr: "Yaşlı orman ve su koruma alanı geri getirilemez. Yeni yol genellikle yeni trafik çeker; ray kamyonu yoldan alır.", en: "Old forest and a water protection area cannot be brought back. A new road usually draws new traffic; rail takes lorries off the road.", de: "Alter Wald und ein Wasserschutzgebiet sind nicht zurückzuholen. Eine neue Straße zieht meist neuen Verkehr an; die Schiene holt Lkw von der Straße." }
        }
      },
      {
        text: { tr: "Yolu Yap, Su Korumasına Sıkı Önlem", en: "Build the Road with Tight Water Protection", de: "Straße bauen, mit strengem Wasserschutz" },
        effects: { budget: -40, happiness: +4, cleanliness: -6 },
        outcome: {
          what: { tr: "Yol yapıldı, yol suyunun toplanıp arıtılması için sızdırmaz kanallar kuruldu. Orman kaybı yerinde kaldı.", en: "The road was built, with sealed drains to collect and treat road runoff. The lost forest stayed lost.", de: "Die Straße wurde gebaut, mit dichten Rinnen zum Sammeln und Reinigen des Straßenwassers. Der Wald blieb verloren." },
          why: { tr: "Yol suyu yağ, lastik tozu ve tuz taşır; içme suyuna ulaşmaması için toplanması gerekir. Önlem riski azaltır, ormanı geri getirmez.", en: "Road runoff carries oil, tyre dust and salt; it has to be caught before it reaches drinking water. The measure lowers the risk but does not bring back the forest.", de: "Straßenwasser führt Öl, Reifenabrieb und Salz; es muss vor dem Trinkwasser abgefangen werden. Das senkt das Risiko, bringt den Wald aber nicht zurück." }
        }
      },
      {
        text: { tr: "Karar Verildi, Kampı Boşalt ve Kes", en: "The Decision Is Made, Clear the Camp and Fell", de: "Entschieden ist entschieden, räumen und roden" },
        effects: { budget: +30, happiness: -8, cleanliness: -12 },
        outcome: {
          what: { tr: "Polis haftalarca süren bir operasyonla kampı boşalttı, ağaçlar kesildi. Ülke çapında protestolar oldu.", en: "Police cleared the camp in an operation lasting weeks and the trees were felled. There were protests across the country.", de: "Die Polizei räumte das Camp in einem wochenlangen Einsatz, die Bäume fielen. Es gab Proteste im ganzen Land." },
          why: { tr: "Yıllar önce verilen kararın bugün ne anlama geldiğini yeniden sormamak, değişen iklim ve trafik bilgisini görmezden gelmektir.", en: "Not asking again what a decision from years ago means today ignores what has since been learned about the climate and traffic.", de: "Nicht neu zu fragen, was eine alte Entscheidung heute bedeutet, ignoriert, was man seither über Klima und Verkehr weiß." }
        }
      }
    ]
  },
  {
    id: 'rheinmain-ahr-rebuild',
    regionId: 'rheinmain',
    title: { tr: "Ahr Vadisi'nde Yeniden Yapım", en: "Rebuilding the Ahr Valley", de: "Wiederaufbau im Ahrtal" },
    description: { tr: "2021 selinde Ahr Vadisi'nde yüzlerce ev yıkıldı. Yeniden yapım fonu milyarlarca avro; evlerin çoğu taşkın alanında aynı yere yeniden yapılabilecek. Bilim insanları vadinin yine su basabileceği konusunda uyarıyor.", en: "Hundreds of homes in the Ahr valley were destroyed in the 2021 flood. The rebuilding fund runs to billions of euros, and most homes may be rebuilt in the same place in the floodplain. Scientists warn the valley could flood again.", de: "Beim Hochwasser 2021 wurden im Ahrtal Hunderte Häuser zerstört. Der Wiederaufbaufonds umfasst Milliarden Euro, die meisten Häuser dürfen am selben Ort im Überschwemmungsgebiet neu entstehen. Fachleute warnen, das Tal könne erneut überflutet werden." },
    location: { provinces: ['Rheinland-Pfalz'] },
    tags: { pollution: ['hazard', 'landuse'] },
    sources: [
      { label: "bpb: Nach der Flut an der Ahr 2021", url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/522893/nach-der-flut-an-der-ahr-2021/', status: 'partly-verified' },
      { label: "ZDFheute: Ahrtal nach dem Hochwasser, was beim Wiederaufbau noch fehlt", url: 'https://www.zdfheute.de/politik/deutschland/flut-hochwasser-ahrtal-wiederaufbau-hochwasserschutz-100.html', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Nehre Yer Aç, En Riskli Evleri Taşı", en: "Give the River Room, Relocate the Riskiest Homes", de: "Dem Fluss Raum geben, die gefährdetsten Häuser verlegen" },
        effects: { budget: -110, happiness: -6, cleanliness: +14 },
        outcome: {
          what: { tr: "Nehir kenarındaki evlerin sahiplerine yukarıda arsa ve tazminat verildi, boşalan alan taşkın çayırına dönüştü. Bazı aileler doğdukları sokağı terk etmek istemedi.", en: "Owners of riverside homes were offered plots higher up and compensation, and the vacated land became flood meadow. Some families did not want to leave the street they were born on.", de: "Besitzer von Ufergrundstücken bekamen höher gelegene Bauplätze und Entschädigung, die freien Flächen wurden zur Flutwiese. Manche Familien wollten ihre Straße nicht verlassen." },
          why: { tr: "Aynı yere aynı evi yapmak bir sonraki selin hasarını önceden yazmaktır. Nehrin taşacak yeri olursa sel yükselmeden yayılır.", en: "Rebuilding the same house in the same place writes the next flood's damage in advance. If the river has space to spill, the flood spreads instead of rising.", de: "Dasselbe Haus am selben Ort zu bauen, schreibt den Schaden der nächsten Flut im Voraus fest. Hat der Fluss Platz, breitet sich die Flut aus, statt zu steigen." }
        }
      },
      {
        text: { tr: "Yerinde Yeniden Yap, Sel Dayanımlı İnşaat Şartı", en: "Rebuild in Place with Flood-Resilient Construction", de: "Am Ort wiederaufbauen, hochwasserresilient bauen" },
        effects: { budget: -80, happiness: +8, cleanliness: +4 },
        outcome: {
          what: { tr: "Evler yerinde yapıldı, zemin katlar su geçirmez malzemeyle ve elektrik tesisatı yukarıda kuruldu. Yerleşim aynı kaldı.", en: "Homes were rebuilt in place, with ground floors in waterproof materials and wiring moved up. The settlement stayed as it was.", de: "Die Häuser wurden am Ort neu gebaut, Erdgeschosse wasserfest, die Elektrik nach oben verlegt. Der Ort blieb, wie er war." },
          why: { tr: "Dayanıklı inşaat hasarı azaltır ama selin kendisini değiştirmez. İnsanlar evlerine dönebilir; risk de onlarla birlikte döner.", en: "Resilient building reduces the damage but does not change the flood itself. People can go home, and the risk goes home with them.", de: "Resilientes Bauen mindert den Schaden, ändert aber nicht die Flut. Die Menschen können heimkehren, das Risiko kehrt mit ihnen heim." }
        }
      },
      {
        text: { tr: "Hız Önemli, Eski Planlarla Yeniden Yap", en: "Speed Matters, Rebuild to the Old Plans", de: "Tempo zählt, nach alten Plänen wiederaufbauen" },
        effects: { budget: -50, happiness: +6, cleanliness: -12 },
        outcome: {
          what: { tr: "Bürokrasi kısaltıldı, evler eski planlarıyla hızla yeniden yükseldi. Köprüler eski darlıklarıyla yapıldı.", en: "Red tape was cut and homes went back up quickly to their old plans. The bridges were rebuilt with their old narrow spans.", de: "Bürokratie wurde gekürzt, die Häuser entstanden rasch nach alten Plänen. Die Brücken wurden mit ihren alten engen Durchlässen gebaut." },
          why: { tr: "2021'de dar köprüler sürüklenen ağaçlarla tıkandı ve suyu yükseltti. Eskisini yeniden yapmak, aynı tıkanmayı yeniden kurmaktır.", en: "In 2021 narrow bridges were blocked by drifting trees and pushed the water higher. Rebuilding the old ones rebuilds the same blockage.", de: "2021 verstopften enge Brücken mit Treibholz und stauten das Wasser. Die alten neu zu bauen, baut dieselbe Verstopfung neu." }
        }
      }
    ]
  },
  {
    id: 'rheinmain-kaub-low-water',
    regionId: 'rheinmain',
    seasons: [1, 2],
    title: { tr: "Kaub'da Ren Kuruyor", en: "The Rhine Runs Dry at Kaub", de: "Der Rhein trocknet bei Kaub aus" },
    description: { tr: "Kurak yazda Ren'in Kaub ölçüm noktası tarihin en düşük seviyesine indi. Mavnalar yüklerinin ancak bir kısmını taşıyabiliyor; kimya fabrikaları ve santraller hammadde sıkıntısı çekiyor, nakliyeciler nehrin taranmasını istiyor.", en: "In a dry summer the Rhine's gauge at Kaub fell to its lowest level on record. Barges can carry only part of their load; chemical plants and power stations are short of supplies, and shippers want the river dredged deeper.", de: "In einem trockenen Sommer fiel der Rheinpegel bei Kaub auf ein Rekordtief. Die Schiffe können nur einen Teil ihrer Ladung tragen; Chemiewerke und Kraftwerke bekommen zu wenig Nachschub, die Schifffahrt fordert eine tiefere Fahrrinne." },
    location: { provinces: ['Rheinland-Pfalz'] },
    tags: { pollution: ['water', 'biodiversity', 'hazard'] },
    sources: [
      { label: "ZDFheute: Niedrigwasser des Rheins, Pegelstand bei Kaub erreicht Rekordtief", url: 'https://www.zdfheute.de/panorama/pegelstand-rhein-rekord-tief-kaub-100.html', status: 'partly-verified' },
      { label: "Logistik Heute: Pegel, Kaub, Fahrverbot, was zum Niedrigwasser wichtig ist", url: 'https://logistik-heute.de/news/binnenschifffahrt-pegel-kaub-fahrverbot-was-zum-niedrigwasser-wichtig-ist-278329.html', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Sığ Gemiye ve Raya Yatırım, Nehre Dokunma", en: "Invest in Shallow Ships and Rail, Leave the River", de: "In flache Schiffe und Schiene investieren, Fluss lassen" },
        effects: { budget: -90, happiness: +2, cleanliness: +12 },
        outcome: {
          what: { tr: "Sığ suda yük taşıyabilen gemilere ve paralel yük treni hatlarına destek verildi. Değişim yavaş; bir sonraki kuraklıkta açık yine büyük oldu.", en: "Support went to ships that can carry loads in shallow water and to parallel freight rail. Change is slow; in the next drought the shortfall was still large.", de: "Gefördert wurden Schiffe, die bei Niedrigwasser laden können, und parallele Güterbahnstrecken. Der Wandel ist langsam; bei der nächsten Dürre war die Lücke noch groß." },
          why: { tr: "Nehri derinleştirmek, kuraklıkla gelen suyu çoğaltmaz; yalnızca akışı ve nehir tabanını değiştirir. Gemiyi nehre uydurmak, nehri gemiye uydurmaktan uzun ömürlüdür.", en: "Deepening the river does not add water in a drought; it only changes the flow and the riverbed. Fitting ships to the river lasts longer than fitting the river to ships.", de: "Eine tiefere Fahrrinne bringt bei Dürre kein Wasser, sie verändert nur Strömung und Flussbett. Schiffe an den Fluss anzupassen hält länger als den Fluss an die Schiffe." }
        }
      },
      {
        text: { tr: "Kaub Darboğazını Tara", en: "Dredge the Kaub Bottleneck", de: "Den Engpass bei Kaub ausbaggern" },
        effects: { budget: -60, happiness: +8, cleanliness: -10 },
        outcome: {
          what: { tr: "Kanal yirmi santim derinleştirildi, mavnalar biraz daha fazla yük alabildi. Taranan bölümde balık yumurtlama alanları kayboldu.", en: "The channel was deepened by twenty centimetres and barges could load a bit more. Fish spawning grounds in the dredged stretch were lost.", de: "Die Fahrrinne wurde um zwanzig Zentimeter vertieft, die Schiffe konnten etwas mehr laden. Im gebaggerten Abschnitt gingen Laichplätze verloren." },
          why: { tr: "Derinleştirme bugünkü yükü kurtarır. Ama nehir tabanı oyuldukça yanındaki taşkın ovaları ve yeraltı suyu da alçalır.", en: "Dredging saves today's cargo. But as the bed is cut deeper, the floodplains and groundwater beside the river drop too.", de: "Baggern rettet die heutige Fracht. Doch je tiefer das Bett wird, desto mehr sinken auch Auen und Grundwasser daneben." }
        }
      },
      {
        text: { tr: "Fabrikalara Kamyon Önceliği, Yasakları Gevşet", en: "Give Factories Lorry Priority, Relax Driving Bans", de: "Lkw-Vorrang für Werke, Fahrverbote lockern" },
        effects: { budget: +10, happiness: +2, cleanliness: -12 },
        outcome: {
          what: { tr: "Pazar sürüş yasakları kaldırıldı, yük kamyonlarla taşındı. Bir mavnanın yükü için onlarca kamyon gerekti, otoyollar tıkandı.", en: "Sunday driving bans were lifted and freight moved by lorry. Dozens of lorries were needed for one barge's load, and the motorways jammed.", de: "Sonntagsfahrverbote fielen, die Fracht ging auf die Straße. Für eine Schiffsladung brauchte es Dutzende Lkw, die Autobahnen verstopften." },
          why: { tr: "Kamyon, aynı yük için mavnadan kat kat fazla yakıt yakar. Kriz anında işe yarar ama alışkanlık olursa salımı büyütür.", en: "A lorry burns many times more fuel than a barge for the same load. It works in a crisis, but as a habit it grows emissions.", de: "Ein Lkw verbraucht für dieselbe Last ein Vielfaches eines Schiffs. In der Krise hilft das, als Gewohnheit steigert es die Emissionen." }
        }
      }
    ]
  },
  {
    id: 'ruhr-luetzerath-garzweiler',
    regionId: 'ruhrgebiet',
    title: { tr: "Lützerath ve Garzweiler", en: "Lützerath and Garzweiler", de: "Lützerath und Garzweiler" },
    description: { tr: "Kuzey Ren-Vestfalya'da kömür şirketi kömürden çıkışı 2030'a çekmeyi kabul etti; karşılığında Lützerath köyünün altındaki linyiti kazabilecek. Köy boşaltıldı; geriye kalan soru, ocağın ne kadar kömür daha çıkaracağı.", en: "In North Rhine-Westphalia the coal company agreed to bring its coal exit forward to 2030; in return it may dig the lignite under the village of Lützerath. The village was cleared; the remaining question is how much more coal the pit will take out.", de: "In NRW hat der Kohlekonzern zugesagt, den Ausstieg auf 2030 vorzuziehen; dafür darf er die Braunkohle unter Lützerath abbaggern. Das Dorf wurde geräumt; offen ist, wie viel Kohle der Tagebau noch fördert." },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['energy', 'air', 'landuse'] },
    sources: [
      { label: "bpb: Räumung von Lützerath", url: 'https://www.bpb.de/kurz-knapp/taegliche-dosis-politik/517121/raeumung-von-luetzerath/', status: 'partly-verified' },
      { label: "DIW: Lützerath wird zum Symbol einer fehlerhaften Energie- und Klimapolitik", url: 'https://www.diw.de/de/diw_01.c.862895.de/luetzerath_wird_zum_symbol_einer_fehlerhaften_energie-_und_klimapolitik.html', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kalan Kömür Miktarına Tavan Koy", en: "Cap the Amount of Coal Still to Be Mined", de: "Die noch zu fördernde Kohlemenge deckeln" },
        effects: { budget: -40, happiness: +4, cleanliness: +14 },
        outcome: {
          what: { tr: "Ocağın 2030'a kadar çıkarabileceği linyit miktarı yasayla sınırlandı. Şirket, santralleri daha az çalıştırmak zorunda kaldı.", en: "The amount of lignite the pit may extract until 2030 was capped by law. The company had to run its plants less.", de: "Die bis 2030 förderbare Braunkohle wurde gesetzlich begrenzt. Der Konzern musste seine Kraftwerke seltener laufen lassen." },
          why: { tr: "Çıkış tarihi tek başına salımı belirlemez; o tarihe kadar ne kadar yakıldığı belirler. Tavan, tarihi gerçek bir karbon miktarına çevirir.", en: "An exit date alone does not determine emissions; how much is burned until then does. A cap turns the date into a real amount of carbon.", de: "Ein Ausstiegsdatum allein bestimmt nicht die Emissionen, sondern wie viel bis dahin verbrannt wird. Ein Deckel macht aus dem Datum eine echte CO₂-Menge." }
        }
      },
      {
        text: { tr: "İşçilere ve Ocak Köylerine Geçiş Paketi", en: "A Transition Package for Workers and Pit Villages", de: "Übergangspaket für Beschäftigte und Tagebaudörfer" },
        effects: { budget: -80, happiness: +8, cleanliness: +4 },
        outcome: {
          what: { tr: "Madencilere erken emeklilik ve yeniden eğitim, ocak çevresindeki köylere yeni sanayi alanları sağlandı. Kömür planı aynı kaldı.", en: "Miners got early retirement and retraining, and the villages around the pit got new industrial sites. The coal plan stayed as it was.", de: "Bergleute bekamen Vorruhestand und Umschulung, die Dörfer am Tagebau neue Gewerbeflächen. Der Kohleplan blieb unverändert." },
          why: { tr: "Kömürden çıkış bir bölgenin bütün ekonomisini değiştirir. Paket insanları korur ama ocağın ne kadar kazacağını değiştirmez.", en: "Leaving coal changes a whole region's economy. The package protects people but does not change how much the pit will dig.", de: "Der Kohleausstieg verändert die gesamte Wirtschaft einer Region. Das Paket schützt die Menschen, ändert aber nicht, wie viel der Tagebau gräbt." }
        }
      },
      {
        text: { tr: "Enerji Güvenliği İçin Çıkışı 2038'e Ertele", en: "Push the Exit Back to 2038 for Energy Security", de: "Ausstieg für die Versorgungssicherheit auf 2038 verschieben" },
        effects: { budget: +60, happiness: -6, cleanliness: -16 },
        outcome: {
          what: { tr: "Anlaşma bozuldu, santraller sekiz yıl daha çalışacak. Ocağın sınırı bir sonraki köye yaklaştı.", en: "The deal was broken and the plants will run eight more years. The pit's edge moved closer to the next village.", de: "Die Vereinbarung wurde aufgekündigt, die Kraftwerke laufen acht Jahre länger. Der Tagebaurand rückte ans nächste Dorf heran." },
          why: { tr: "Linyit en çok karbon salan yakıttır. Lützerath bir anlaşmanın bedeliydi; anlaşmayı bozmak bedeli geri vermeden kazancı geri almaktır.", en: "Lignite is the most carbon-intensive fuel. Lützerath was the price of a deal; breaking the deal takes back the gain without returning the price.", de: "Braunkohle ist der CO₂-intensivste Brennstoff. Lützerath war der Preis eines Deals; den Deal zu brechen nimmt den Gewinn zurück, ohne den Preis zurückzugeben." }
        }
      }
    ]
  },
  {
    id: 'ruhr-datteln-4',
    regionId: 'ruhrgebiet',
    title: { tr: "Datteln 4: Son Açılan Kömür Santrali", en: "Datteln 4: The Last Coal Plant to Open", de: "Datteln 4: Das letzte neue Kohlekraftwerk" },
    description: { tr: "Ruhr bölgesindeki Datteln 4, 2020'de ülke kömürden çıkmaya hazırlanırken açılan son taş kömürü santrali oldu. 2025'te el değiştirdi; şimdi soru, yeni sahibinin onu ne kadar daha çalıştıracağı. Erken kapatma pahalı tazminat demek.", en: "Datteln 4 in the Ruhr was the last hard-coal plant to open, in 2020, just as the country was preparing to leave coal. It changed hands in 2025; the question now is how long its new owner will run it. Closing it early means expensive compensation.", de: "Datteln 4 im Ruhrgebiet ging 2020 als letztes Steinkohlekraftwerk ans Netz, als das Land gerade den Kohleausstieg vorbereitete. 2025 wechselte es den Besitzer; nun ist die Frage, wie lange es noch läuft. Eine frühe Stilllegung bedeutet teure Entschädigung." },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['energy', 'air'] },
    sources: [
      { label: "Rigzone: Uniper completes sale of German coal power plant (2025)", url: 'https://www.rigzone.com/news/uniper_completes_sale_of_german_coal_power_plant-02-dec-2025-182429-article/', status: 'partly-verified' },
      { label: "ZfK: Kohlekraftwerk Datteln 4 geht in regulären Betrieb", url: 'https://www.zfk.de/energie/strom/kohlekraftwerk-datteln-4-geht-am-wochenende-in-regulaeren-betrieb', status: 'partly-verified' },
      { label: "Börsen-Zeitung: Datteln IV, das nächste Kapitel einer unendlichen Geschichte", url: 'https://www.boersen-zeitung.de/kompakt/datteln-iv-das-naechste-kapitel-einer-unendlichen-geschichte-92c34d60-85c3-11ed-a311-f90ecc32c8e4', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Tazminat Öde, Erken Kapat", en: "Pay Compensation, Close It Early", de: "Entschädigen, früh stilllegen" },
        effects: { budget: -120, happiness: -4, cleanliness: +16 },
        outcome: {
          what: { tr: "Santral planlanandan yıllar önce kapandı, şirkete tazminat ödendi. Vergi mükellefleri kapatmak için para ödemeyi tuhaf buldu.", en: "The plant closed years earlier than planned and the company was compensated. Taxpayers found it odd to pay for a closure.", de: "Das Kraftwerk ging Jahre früher vom Netz, die Firma wurde entschädigt. Steuerzahler fanden es seltsam, für eine Stilllegung zu zahlen." },
          why: { tr: "Yeni bir kömür santrali onlarca yıl çalışmak için yapılır. Erken kapatmak pahalıdır, ama her çalıştığı yıl milyonlarca ton karbon demektir.", en: "A new coal plant is built to run for decades. Closing it early is expensive, but every year it runs means millions of tonnes of carbon.", de: "Ein neues Kohlekraftwerk ist auf Jahrzehnte ausgelegt. Früh stillzulegen ist teuer, doch jedes Betriebsjahr bedeutet Millionen Tonnen CO₂." }
        }
      },
      {
        text: { tr: "Gaz ve Hidrojene Dönüştürmeyi Şart Koş", en: "Require Conversion to Gas and Hydrogen", de: "Umrüstung auf Gas und Wasserstoff vorschreiben" },
        effects: { budget: -60, happiness: +4, cleanliness: +8 },
        outcome: {
          what: { tr: "Yeni sahip, santrali hidrojene hazır gaz türbinine çevirmeyi kabul etti. Uzaktan ısıtmaya bağlı mahalleler ısısız kalmadı.", en: "The new owner agreed to convert the plant into a hydrogen-ready gas turbine. Districts on its heat network did not lose their heating.", de: "Der neue Eigentümer stimmte der Umrüstung auf eine wasserstofffähige Gasturbine zu. Die Fernwärmeviertel blieben versorgt." },
          why: { tr: "Santralin şebeke bağlantısı ve ısı hattı değerlidir. Yakıtı değiştirmek altyapıyı korur, salımı yarıya indirir; hidrojen gelene kadar hâlâ fosildir.", en: "The plant's grid connection and heat network are valuable. Switching fuel keeps the infrastructure and halves emissions; until hydrogen comes it is still fossil.", de: "Netzanschluss und Wärmenetz des Kraftwerks sind wertvoll. Ein Brennstoffwechsel erhält die Infrastruktur und halbiert die Emissionen; bis Wasserstoff kommt, bleibt es fossil." }
        }
      },
      {
        text: { tr: "En Modern Santral Bu, Sonuna Kadar Çalışsın", en: "It's the Most Modern Plant, Let It Run to the End", de: "Das modernste Kraftwerk, bis zum Ende laufen lassen" },
        effects: { budget: +50, happiness: +2, cleanliness: -14 },
        outcome: {
          what: { tr: "Santral 2038'e kadar çalışacak. Kömürün çoğu deniz yoluyla yurt dışından geldi.", en: "The plant will run until 2038. Most of its coal arrived by sea from abroad.", de: "Das Kraftwerk läuft bis 2038. Ein Großteil der Kohle kam per Schiff aus dem Ausland." },
          why: { tr: "Modern olmak daha az kirli olmak demektir, temiz olmak değil. Eski santralleri kapatıp bunu açık tutmak, salımı azaltmadan sadece yeniler.", en: "Modern means less dirty, not clean. Closing old plants while keeping this one open renews the emissions rather than cutting them.", de: "Modern heißt weniger schmutzig, nicht sauber. Alte Werke zu schließen und dieses offen zu halten, erneuert die Emissionen, statt sie zu senken." }
        }
      }
    ]
  },
  {
    id: 'ruhr-sauerland-pft',
    regionId: 'ruhrgebiet',
    title: { tr: "Sauerland Tarlalarından Ruhr Suyuna", en: "From Sauerland Fields into Ruhr Water", de: "Von Sauerländer Feldern ins Ruhrwasser" },
    description: { tr: "2006'da Sauerland'da tarlalara 'toprak iyileştirici' diye atık karışımı serildiği ortaya çıktı; içindeki PFT yağmurla Möhne ve Ruhr nehirlerine akmıştı. Ruhr bölgesi içme suyunu bu nehirlerden alıyor. Kirli tarlaların ne olacağı hâlâ size kalmış.", en: "In 2006 it came out that a waste mixture had been spread on fields in the Sauerland as a 'soil improver'; the PFT in it had washed into the Möhne and Ruhr with the rain. The Ruhr region drinks from these rivers. What happens to the contaminated fields is still up to you.", de: "2006 kam heraus, dass im Sauerland ein Abfallgemisch als „Bodenverbesserer“ auf Felder gebracht worden war; das PFT darin war mit dem Regen in Möhne und Ruhr gelangt. Das Ruhrgebiet trinkt aus diesen Flüssen. Was mit den belasteten Feldern geschieht, liegt noch immer bei Ihnen." },
    location: { provinces: ['Nordrhein-Westfalen'] },
    tags: { pollution: ['water', 'soil', 'hazard'] },
    sources: [
      { label: "taz: In NRWs Flüssen fließt Gift", url: 'https://taz.de/!416851', status: 'partly-verified' },
      { label: "taz: Das Gift kommt mit dem Wasser", url: 'https://taz.de/!350377', status: 'partly-verified' }
    ],
    choices: [
      {
        text: { tr: "Kirli Tarlalardaki Suyu Topla ve Arıt", en: "Collect and Treat Runoff from the Contaminated Fields", de: "Sickerwasser der belasteten Felder fassen und reinigen" },
        effects: { budget: -80, happiness: 0, cleanliness: +14 },
        outcome: {
          what: { tr: "Kirli tarlaların altından drenaj çekildi, su aktif karbonla arıtılıp nehre verildi. Ruhr'daki değerler düştü.", en: "Drains were laid under the contaminated fields and the water treated with activated carbon before reaching the river. Readings in the Ruhr fell.", de: "Unter den belasteten Feldern wurden Drainagen gelegt, das Wasser mit Aktivkohle gereinigt. Die Werte in der Ruhr sanken." },
          why: { tr: "Kaynağın birkaç tarla olduğu biliniyorsa, kirliliği nehre karışıp seyrelmeden yakalamak en ucuz yerdir.", en: "When the source is known to be a few fields, catching the pollution before it mixes into the river is the cheapest place to do it.", de: "Ist die Quelle auf wenige Felder begrenzt, ist es am billigsten, die Belastung abzufangen, bevor sie sich im Fluss verdünnt." }
        }
      },
      {
        text: { tr: "Atık Kökenli Gübre ve Toprak İyileştiriciyi Yasakla", en: "Ban Waste-Derived Fertilisers and Soil Improvers", de: "Abfallbasierte Dünger und Bodenverbesserer verbieten" },
        effects: { budget: -20, happiness: -6, cleanliness: +10 },
        outcome: {
          what: { tr: "Sanayi atığından yapılan toprak ürünleri yasaklandı. Çiftçiler gübre maliyetinin arttığını söyledi; arıtma çamuru tarlaya serilmez oldu.", en: "Soil products made from industrial waste were banned. Farmers said fertiliser costs went up; sewage sludge no longer went onto fields.", de: "Bodenprodukte aus Industrieabfall wurden verboten. Bauern beklagten höhere Düngerkosten; Klärschlamm kam nicht mehr aufs Feld." },
          why: { tr: "Ucuz 'iyileştirici' çoğu zaman pahalı atığın tarlaya gönderilmiş halidir. Yasak, bir sonraki skandalı önler; bugünkü kirliliği temizlemez.", en: "A cheap 'improver' is often expensive waste sent to a field. A ban prevents the next scandal; it does not clean up today's.", de: "Ein billiger „Verbesserer“ ist oft teurer Abfall, den man aufs Feld schickt. Ein Verbot verhindert den nächsten Skandal, reinigt aber nicht den heutigen." }
        }
      },
      {
        text: { tr: "Su İşletmeleri Filtreliyor, Yeterli", en: "The Waterworks Filter It, That's Enough", de: "Die Wasserwerke filtern, das reicht" },
        effects: { budget: +10, happiness: +3, cleanliness: -10 },
        outcome: {
          what: { tr: "Ek önlem alınmadı, çiftçilerin işine karışılmadı. Su faturalarına filtre maliyeti eklendi; Möhne'nin balıklarında PFT ölçülmeye devam etti.", en: "Nothing more was done and farmers were left alone. The filter cost was added to water bills, and PFT was still measured in Möhne fish.", de: "Weitere Schritte unterblieben, die Bauern blieben unbehelligt. Die Filterkosten landeten auf der Wasserrechnung, in Möhne-Fischen wurde weiter PFT gemessen." },
          why: { tr: "Su işletmesinde filtrelemek insanı korur ama nehri korumaz. Masrafı da kirletenin değil, su içenin faturasına yazar.", en: "Filtering at the waterworks protects people but not the river. And it puts the cost on the drinker's bill, not the polluter's.", de: "Filtern im Wasserwerk schützt die Menschen, nicht den Fluss. Und die Kosten trägt der Trinkende, nicht der Verursacher." }
        }
      }
    ]
  }
];
