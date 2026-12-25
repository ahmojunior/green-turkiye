import type { LetterKind, LocalizedText } from '../types';

// What the citizens write. The reducer stores only facts (who, which decision);
// storyText.ts puts a letter together from these pieces:
//   who I am (first letter only) + what happened + the underlined line + P.S.
// {event}, {days} and {project} are filled in when the letter is shown.

const x = (tr: string, en: string, de: string): LocalizedText => ({ tr, en, de });

/** Whose handwriting: an old cursive, a working hand, a neat school hand. */
export type Hand = 'old' | 'work' | 'neat';
/** What someone sees from where they live, so a bank clerk never writes about nets. */
export type Outlook = 'sea' | 'land' | 'town';

export interface Voice {
    hand: Hand;
    outlook: Outlook;
    intro: LocalizedText;
    /** Added to letters with good news. */
    ps: LocalizedText;
}

const v = (hand: Hand, outlook: Outlook, intro: LocalizedText, ps: LocalizedText): Voice => ({ hand, outlook, intro, ps });

/** Keyed by the ids in story.ts CHARACTERS; npm test checks that nobody is missing. */
export const VOICES: Record<string, Voice> = {
    // Türkiye
    ayse: v('neat', 'town',
        x('Ben Ayşe, Kocaeli’de ilkokul öğretmeniyim. Sınıfımın penceresi fabrika bacalarına bakıyor.', 'I am Ayşe, a primary school teacher in Kocaeli. My classroom window looks out on the factory chimneys.', 'Ich bin Ayşe und unterrichte an einer Grundschule in Kocaeli. Mein Klassenfenster geht auf die Fabrikschornsteine hinaus.'),
        x('Öğrencilerim zarfın içine bir ağaç resmi koymamı istedi. Katlayınca biraz buruştu, kusura bakmayın.', 'My pupils asked me to put a drawing of a tree in the envelope. It got a little creased when I folded it, sorry.', 'Meine Schüler wollten, dass ich ein gemaltes Bild von einem Baum beilege. Beim Falten ist es etwas zerknittert, Entschuldigung.')),
    riza: v('work', 'sea',
        x('Ben Rıza, Çanakkale’de balıkçıyım. Boğaz’ın akıntısını elimin içi gibi bilirim.', 'I am Rıza, a fisherman in Çanakkale. I know the currents of the strait like the back of my hand.', 'Ich bin Rıza, Fischer in Çanakkale. Die Strömungen der Meerenge kenne ich wie meine Westentasche.'),
        x('Yolunuz düşerse iskeleye uğrayın, balık ekmek benden.', 'If you are ever nearby, come by the pier. The fish sandwich is on me.', 'Wenn Sie einmal hier sind, kommen Sie am Anleger vorbei. Das Fischbrötchen geht auf mich.')),
    hasan: v('old', 'sea',
        x('Ben Rize’den balıkçı Hasan, burada herkes bana amca der. Kayığım babamdan kaldı, ondan da yaşlıyım artık.', 'I am Hasan, a fisherman from Rize; everyone here calls me uncle. My boat was my father’s, and by now I am older than he ever was.', 'Ich bin Hasan, Fischer aus Rize, hier nennen mich alle Onkel. Mein Boot gehörte meinem Vater, und inzwischen bin ich älter, als er je wurde.'),
        x('Gözlük bulamadım, yazım kargacık burgacık oldu. Torunum “okunuyor dede” diyor.', 'I could not find my glasses, so my writing is a scrawl. My grandson says it can be read.', 'Ich habe meine Brille nicht gefunden, deshalb das Gekrakel. Mein Enkel sagt, man kann es lesen.')),
    fadime: v('old', 'land',
        x('Ben Fadime, Trabzon’da çay toplarım. Bahçem öyle dik ki aşağı inmesi kolay, çıkması bir ömür.', 'I am Fadime and I grow tea in Trabzon. My garden is so steep that going down is easy and coming up takes a lifetime.', 'Ich bin Fadime und baue in Trabzon Tee an. Mein Garten ist so steil: Hinunter geht es leicht, hinauf dauert es ein Leben.'),
        x('Size bir paket çay ayırdım, bu yılın ilk hasadı. Açık demleyin, bizimki serttir.', 'I have put a packet of tea aside for you, the first harvest of the year. Brew it light, ours is strong.', 'Ich habe Ihnen ein Päckchen Tee zurückgelegt, die erste Ernte des Jahres. Nicht zu lange ziehen lassen, unserer ist kräftig.')),
    deniz: v('neat', 'town',
        x('Ben Deniz, İzmir’de üniversite okuyorum. Mektup yazmak babaannemin fikriydi, “maili kimse okumaz” dedi.', 'I am Deniz, a university student in İzmir. Writing a letter was my grandmother’s idea; she says nobody reads e-mail.', 'Ich bin Deniz und studiere in İzmir. Der Brief war die Idee meiner Großmutter, sie sagt, E-Mails liest niemand.'),
        x('İlk kez pul yapıştırdım, doğru köşe burası mıydı?', 'This was my first time sticking on a stamp. Is this the right corner?', 'Ich habe zum ersten Mal eine Briefmarke aufgeklebt. Ist das die richtige Ecke?')),
    mustafa: v('old', 'land',
        x('Ben Mustafa, Muğla’da zeytincilik yaparım. En yaşlı ağacımı dedemin dedesi dikmiş.', 'I am Mustafa and I grow olives in Muğla. My oldest tree was planted by my grandfather’s grandfather.', 'Ich bin Mustafa und baue in Muğla Oliven an. Meinen ältesten Baum hat der Großvater meines Großvaters gepflanzt.'),
        x('Hanım selam söylüyor, bir şişe de yağ ayırdı size.', 'My wife sends her regards, and she has put aside a bottle of oil for you.', 'Meine Frau lässt grüßen und hat Ihnen eine Flasche Öl zurückgelegt.')),
    halil: v('work', 'land',
        x('Ben Halil, Konya’da buğday ekerim. Burada herkes önce göğe bakar, sonra saate.', 'I am Halil and I grow wheat in Konya. Here we look at the sky first and at the clock second.', 'Ich bin Halil und baue in Konya Weizen an. Hier schaut man erst in den Himmel und dann auf die Uhr.'),
        x('Bu mektubu traktörde yazdım, titreme ondandır.', 'I wrote this on the tractor, which explains the wobble.', 'Diesen Brief habe ich auf dem Traktor geschrieben, daher das Gewackel.')),
    elif: v('neat', 'town',
        x('Ben Elif, Ankara’da hemşireyim. Bu satırları gece nöbetinde, koridor sessizken yazıyorum.', 'I am Elif, a nurse in Ankara. I am writing this on the night shift, while the corridor is quiet.', 'Ich bin Elif, Krankenpflegerin in Ankara. Ich schreibe das in der Nachtschicht, während der Flur still ist.'),
        x('Kızım zarfa bir çıkartma yapıştırdı. Sökmeye kıyamadım.', 'My daughter put a sticker on the envelope. I did not have the heart to take it off.', 'Meine Tochter hat einen Aufkleber auf den Umschlag geklebt. Ich habe es nicht übers Herz gebracht, ihn abzuziehen.')),
    serkan: v('work', 'town',
        x('Ben Serkan, Antalya’da sekiz odalı bir pansiyonum var. Misafir en çok manzarayı sorar, cevabı size bağlı.', 'I am Serkan and I run an eight-room guesthouse in Antalya. Guests always ask about the view, and the answer depends on you.', 'Ich bin Serkan und habe in Antalya eine Pension mit acht Zimmern. Die Gäste fragen immer nach der Aussicht, und die Antwort hängt von Ihnen ab.'),
        x('Misafir defterimizin ilk sayfasını sizin için boş bıraktım.', 'I have kept the first page of our guest book empty for you.', 'Die erste Seite unseres Gästebuchs habe ich für Sie frei gelassen.')),
    zeynep: v('work', 'land',
        x('Ben Zeynep, Mersin’de portakal ve limon yetiştiriyorum. Çiçek zamanı bütün köy kolonya gibi kokar.', 'I am Zeynep and I grow oranges and lemons in Mersin. At blossom time the whole village smells like cologne.', 'Ich bin Zeynep und baue in Mersin Orangen und Zitronen an. Zur Blütezeit duftet das ganze Dorf wie Kölnischwasser.'),
        x('Mektubun köşesi sarıysa limon suyudur, korkmayın.', 'If the corner of this letter is yellow, do not worry, it is lemon juice.', 'Falls die Ecke des Briefs gelb ist, keine Sorge, das ist Zitronensaft.')),
    rojda: v('neat', 'town',
        x('Ben Rojda, Van’da öğretmenim. Kışın okula giden yol kapanınca dersi muhtarın evinde yaparız.', 'I am Rojda, a teacher in Van. When snow closes the road to school in winter, we hold class in the village head’s house.', 'Ich bin Rojda, Lehrerin in Van. Wenn im Winter die Straße zur Schule zugeschneit ist, halten wir den Unterricht beim Dorfvorsteher ab.'),
        x('Sınıf bu mektuptaki yazım hatalarını saydı. Hiç yokmuş, çok üzüldüler.', 'My class checked this letter for spelling mistakes. There were none, and they were very disappointed.', 'Meine Klasse hat diesen Brief auf Rechtschreibfehler geprüft. Es gab keine, sie waren sehr enttäuscht.')),
    kemal: v('old', 'land',
        x('Ben Erzurum’dan Kemal, kırk baş hayvanım var. Hepsinin adını bilirim, komşularınkini karıştırırım.', 'I am Kemal from Erzurum and I keep forty head of cattle. I know all their names; it is the neighbours’ I mix up.', 'Ich bin Kemal aus Erzurum und habe vierzig Rinder. Ihre Namen kenne ich alle, nur die der Nachbarn verwechsle ich.'),
        x('Dün doğan buzağıya sizin adınızı veremedik, adınızı bilmiyoruz. Yazarsanız veririz.', 'We could not name yesterday’s calf after you because we do not know your name. Write to us and we will.', 'Das Kalb von gestern konnten wir nicht nach Ihnen benennen, wir kennen Ihren Namen nicht. Schreiben Sie uns, dann holen wir es nach.')),
    ahmet: v('work', 'land',
        x('Ben Ahmet, Şanlıurfa’da pamuk ekiyorum. Burada su konuşulunca herkes susar ve dinler.', 'I am Ahmet and I grow cotton in Şanlıurfa. Here, when someone talks about water, everyone goes quiet and listens.', 'Ich bin Ahmet und baue in Şanlıurfa Baumwolle an. Wenn hier jemand über Wasser spricht, werden alle still und hören zu.'),
        x('Zarfa bir pamuk kozası koydum. Avucunuzda tutun, bizim emeğimiz o kadar hafif işte.', 'I put a cotton boll in the envelope. Hold it in your hand; that is how light all our work is.', 'Ich habe eine Baumwollkapsel beigelegt. Halten Sie sie in der Hand, so leicht ist unsere ganze Arbeit.')),
    leyla: v('work', 'town',
        x('Ben Leyla, Gaziantep’te baharat dükkânım var. Mahallede ne olursa önce benim tezgâhta duyulur.', 'I am Leyla and I run a spice shop in Gaziantep. Whatever happens in the neighbourhood is heard at my counter first.', 'Ich bin Leyla und habe einen Gewürzladen in Gaziantep. Was im Viertel passiert, hört man zuerst an meiner Theke.'),
        x('Mektup biraz kimyon kokuyorsa tezgâhın üstünde yazdığımdandır.', 'If this letter smells of cumin, it is because I wrote it on the counter.', 'Falls der Brief nach Kreuzkümmel riecht: Ich habe ihn auf der Theke geschrieben.')),
    // Deutschland
    jens: v('work', 'sea',
        x('Ben Jens, Hamburg limanında çalışıyorum. Vardiyam sabah dörtte başlar, martılar benden önce gelir.', 'I am Jens and I work in the port of Hamburg. My shift starts at four in the morning, and the gulls still beat me to it.', 'Ich bin Jens und arbeite im Hamburger Hafen. Meine Schicht beginnt um vier Uhr früh, und die Möwen sind trotzdem vor mir da.'),
        x('Kahve lekesi için özür dilerim. Mola on dakika.', 'Sorry about the coffee stain. The break is ten minutes long.', 'Entschuldigen Sie den Kaffeefleck. Die Pause dauert zehn Minuten.')),
    anke: v('work', 'sea',
        x('Ben Anke, Schleswig-Holstein kıyısında karides avlarım. Annem de aynı teknedeydi.', 'I am Anke and I fish for shrimp off Schleswig-Holstein. My mother worked on the same boat.', 'Ich bin Anke und fische Krabben vor der Küste Schleswig-Holsteins. Meine Mutter war schon auf demselben Kutter.'),
        x('Karides ayıklamayı bilmiyorsanız öğretirim, on dakikada kapılır.', 'If you do not know how to peel shrimp, I will teach you. It takes ten minutes to learn.', 'Falls Sie nicht wissen, wie man Krabben pult, zeige ich es Ihnen. Das lernt man in zehn Minuten.')),
    klaus: v('old', 'town',
        x('Ben Klaus, Ruhr’da emekli madenciyim. Eskiden çamaşırı dışarı asamazdık, akşama gri olurdu.', 'I am Klaus, a retired miner from the Ruhr. We once could not hang the washing outside; it was grey by evening.', 'Ich bin Klaus, Bergmann im Ruhestand aus dem Ruhrgebiet. Früher konnten wir die Wäsche nicht draußen aufhängen, abends war sie grau.'),
        x('Bizde “Glück auf” denir, sağ salim yukarı çık demektir. Size de öyle.', 'Miners here say “Glück auf”: may you come back up safely. The same to you.', 'Glück auf, wie wir hier sagen.')),
    aylin: v('neat', 'town',
        x('Ben Aylin, Ruhr bölgesinde öğretmenim. Dedem buraya madende çalışmaya gelmiş, ben o madenin müzesine öğrenci götürüyorum.', 'I am Aylin, a teacher in the Ruhr area. My grandfather came here to work in the mine; I take my pupils to the museum it became.', 'Ich bin Aylin, Lehrerin im Ruhrgebiet. Mein Großvater kam her, um im Bergwerk zu arbeiten; ich gehe mit meinen Schülern ins Museum, das daraus wurde.'),
        x('5-B sınıfı size bir soru gönderdi: “Yönetici olunca ödev var mı?”', 'Class 5B sends you a question: “Do managers get homework?”', 'Die 5b hat eine Frage an Sie: „Bekommt man als Chef auch Hausaufgaben?“')),
    sabine: v('neat', 'town',
        x('Ben Sabine, Hessen’de bir bankada çalışıyorum. Bütün gün sayılara bakarım ama bu mektup sayılarla ilgili değil.', 'I am Sabine and I work in a bank in Hesse. I look at figures all day, but this letter is not about figures.', 'Ich bin Sabine und arbeite in Hessen bei einer Bank. Den ganzen Tag sehe ich Zahlen, aber in diesem Brief geht es nicht um Zahlen.'),
        x('Öğle aramı artık nehir kıyısında geçiriyorum. Sandviçimin yarısını ördekler yiyor.', 'I spend my lunch break by the river now. The ducks eat half my sandwich.', 'Meine Mittagspause verbringe ich jetzt am Fluss. Die Hälfte meines Brots fressen die Enten.')),
    peter: v('old', 'land',
        x('Ben Peter, Ren kıyısında bağcıyım. Bağ dik, bacaklarım yaşlı, inadım yerinde.', 'I am Peter, a winemaker on the Rhine. The slope is steep, my legs are old and my stubbornness is intact.', 'Ich bin Peter, Winzer am Rhein. Der Hang ist steil, die Beine sind alt, der Dickkopf ist noch da.'),
        x('Üzüm suyundan bir kasa ayırdım, bu yıl çok tatlı oldu.', 'I have set aside a crate of grape juice for you. It turned out very sweet this year.', 'Eine Kiste Traubensaft steht für Sie bereit. Er ist dieses Jahr sehr süß geworden.')),
    resi: v('old', 'land',
        x('Ben Resi, Bavyera’da on iki ineğim var. Yazın yaylaya çıkarız, orada telefon çekmez, mektup yazılır.', 'I am Resi and I keep twelve cows in Bavaria. In summer we go up to the high pasture; there is no phone signal there, so one writes letters.', 'Ich bin Resi und habe zwölf Kühe in Bayern. Im Sommer sind wir auf der Alm, da gibt es kein Netz, also schreibt man Briefe.'),
        x('İneğim Liesl kâğıdın bir köşesini yedi. İçeriğe itirazı yok.', 'My cow Liesl ate a corner of the page. She has no objection to the contents.', 'Meine Kuh Liesl hat eine Ecke vom Blatt gefressen. Gegen den Inhalt hat sie nichts.')),
    florian: v('work', 'land',
        x('Ben Florian, Bavyera’da orman muhafızıyım. Ağaçlar yavaş konuşur, ben size çevirisini yazıyorum.', 'I am Florian, a forester in Bavaria. Trees speak slowly, so here is my translation.', 'Ich bin Florian, Förster in Bayern. Bäume reden langsam, ich schreibe Ihnen die Übersetzung.'),
        x('Zarftaki tohum ladin değil, kayın. Saksıya dikin, acele etmeyin.', 'The seed in the envelope is beech, not spruce. Put it in a pot and take your time.', 'Der Samen im Umschlag ist Buche, nicht Fichte. In einen Topf damit, und keine Eile.')),
    markus: v('neat', 'town',
        x('Ben Markus, Stuttgart yakınında mühendisim. Normalde rapor yazarım, mektup yazmak daha zormuş.', 'I am Markus, an engineer near Stuttgart. I usually write reports; letters turn out to be harder.', 'Ich bin Markus, Ingenieur in der Nähe von Stuttgart. Sonst schreibe ich Berichte, ein Brief ist schwerer.'),
        x('Bu mektubun üç taslağı vardı. Eşim en kısa olanı seçti.', 'There were three drafts of this letter. My wife chose the shortest.', 'Von diesem Brief gab es drei Entwürfe. Meine Frau hat den kürzesten ausgesucht.')),
    lena: v('neat', 'land',
        x('Ben Lena, Kara Orman’ın eteğinde arıcıyım. Arılarım nereye uçarsa ben oranın halini bilirim.', 'I am Lena, a beekeeper at the edge of the Black Forest. Wherever my bees fly, I know how things are there.', 'Ich bin Lena, Imkerin am Rand des Schwarzwalds. Wohin meine Bienen fliegen, da weiß ich, wie es steht.'),
        x('Kâğıt biraz yapışkansa kusura bakmayın, balın suçu.', 'If the paper is a little sticky, blame the honey.', 'Falls das Papier klebt: Schuld ist der Honig.')),
    gisela: v('old', 'town',
        x('Ben Gisela, Saksonya’da yaşıyorum, yetmiş dört yaşındayım. Bu kasabanın üç ayrı rengini gördüm, en çok griyi.', 'I am Gisela, seventy-four, from Saxony. I have seen this town in three different colours, mostly grey.', 'Ich bin Gisela, vierundsiebzig, aus Sachsen. Ich habe diese Stadt in drei Farben erlebt, meistens in Grau.'),
        x('Erikli kek yaptım. Postaya verilmiyormuş, gelip yemeniz gerekecek.', 'I baked a plum cake. Apparently it cannot be posted, so you will have to come and eat it.', 'Ich habe Pflaumenkuchen gebacken. Den kann man nicht verschicken, Sie müssen also vorbeikommen.')),
    uwe: v('work', 'land',
        x('Ben Uwe, Brandenburg’da patates ve çavdar ekerim. Toprağımız kumludur, su verirsin, ertesi gün yine ister.', 'I am Uwe and I grow potatoes and rye in Brandenburg. Our soil is sandy: water it today and it asks again tomorrow.', 'Ich bin Uwe und baue in Brandenburg Kartoffeln und Roggen an. Unser Boden ist sandig: Heute gegossen, morgen will er wieder.'),
        x('Leylekler ahırın çatısına döndü. Kirayı hâlâ ödemiyorlar.', 'The storks are back on the barn roof. They still do not pay rent.', 'Die Störche sind zurück auf dem Scheunendach. Miete zahlen sie immer noch nicht.')),
    // United Kingdom
    fiona: v('neat', 'town',
        x('Ben Fiona, Edinburgh’da hemşireyim. Boş günlerimde tepelere çıkarım, genelde yağmura yakalanırım.', 'I am Fiona, a nurse in Edinburgh. On my days off I walk in the hills and usually get rained on.', 'Ich bin Fiona, Krankenpflegerin in Edinburgh. An freien Tagen gehe ich in die Hügel und werde meistens nass.'),
        x('Mürekkep dağıldıysa sebebi yağmur. Burası İskoçya.', 'If the ink has run, that is the rain. This is Scotland.', 'Falls die Tinte verlaufen ist: Das war der Regen. Wir sind in Schottland.')),
    angus: v('old', 'sea',
        x('Ben Angus, Dumfries’te balıkçıyım. Az konuşurum, mektup bana göre.', 'I am Angus, a fisherman from Dumfries. I am not much of a talker, so a letter suits me.', 'Ich bin Angus, Fischer aus Dumfries. Ich rede nicht viel, ein Brief passt zu mir.'),
        x('Bu, on yılda yazdığım ikinci mektup. İlki vergi dairesineydi.', 'This is my second letter in ten years. The first was to the tax office.', 'Das ist mein zweiter Brief in zehn Jahren. Der erste ging ans Finanzamt.')),
    tom: v('work', 'land',
        x('Ben Tom, Cumbria’da koyun yetiştiriyorum. Köpeğim Meg işin çoğunu yapar, ben imzayı atarım.', 'I am Tom and I keep sheep in Cumbria. My dog Meg does most of the work and I do the signing.', 'Ich bin Tom und halte Schafe in Cumbria. Meine Hündin Meg macht die meiste Arbeit, ich unterschreibe.'),
        x('Alttaki çamur lekesi Meg’in patisi. Onu da imza sayın.', 'The muddy mark at the bottom is Meg’s paw. Count it as a signature.', 'Der Schlammfleck unten ist Megs Pfote. Zählen Sie ihn als Unterschrift.')),
    priya: v('neat', 'town',
        x('Ben Priya, Sunderland’de bir köşe dükkânım var. Süt, gazete ve bütün mahallenin derdi bende satılır.', 'I am Priya and I run a corner shop in Sunderland. I sell milk, newspapers and the whole street’s troubles.', 'Ich bin Priya und habe einen Eckladen in Sunderland. Bei mir gibt es Milch, Zeitungen und die Sorgen der ganzen Straße.'),
        x('Pulu kasadan aldım, parasını da kasaya koydum. Kayıtlara geçsin.', 'I took the stamp from my own till and paid for it. Let the record show.', 'Die Briefmarke ist aus meiner eigenen Kasse, bezahlt habe ich sie auch. Fürs Protokoll.')),
    ray: v('old', 'town',
        x('Ben Ray, Derbyshire’da emekli madenciyim. Hâlâ sabah beşte uyanırım, nereye gideceğimi bilmeden.', 'I am Ray, a retired miner from Derbyshire. I still wake at five, with nowhere to be.', 'Ich bin Ray, Bergmann im Ruhestand aus Derbyshire. Ich wache immer noch um fünf auf, ohne zu wissen, wohin.'),
        x('Güvercinlerim de iyi. Sormadınız ama söyleyeyim dedim.', 'My pigeons are well too. You did not ask, but I thought I would mention it.', 'Meinen Tauben geht es auch gut. Sie haben nicht gefragt, aber ich wollte es sagen.')),
    amira: v('neat', 'town',
        x('Ben Amira, Leicestershire’da öğretmenim. Bu mektubu sınıfla birlikte yazacaktık ama otuz kişi bir cümlede anlaşamadı.', 'I am Amira, a teacher in Leicestershire. The class and I were going to write this together, but thirty people could not agree on one sentence.', 'Ich bin Amira, Lehrerin in Leicestershire. Die Klasse und ich wollten das zusammen schreiben, aber dreißig Leute konnten sich auf keinen Satz einigen.'),
        x('Sınıf oylama yaptı: 28 evet, 1 hayır, 1 “yemek ne zaman”.', 'The class took a vote on you: 28 yes, 1 no and 1 “when is lunch”.', 'Die Klasse hat über Sie abgestimmt: 28-mal Ja, einmal Nein, einmal „Wann gibt es Essen?“.')),
    rhys: v('neat', 'town',
        x('Ben Rhys, Cardiff’te öğrenciyim. Yurttaki yazıcı bozuk, o yüzden elle yazıyorum.', 'I am Rhys, a student in Cardiff. The printer in halls is broken, so I am writing by hand.', 'Ich bin Rhys, Student in Cardiff. Der Drucker im Wohnheim ist kaputt, deshalb schreibe ich mit der Hand.'),
        x('Annem bu mektubu yazdığıma inanmadı, fotoğrafını çekip gönderdim.', 'My mum did not believe I was writing a letter, so I sent her a photo of it.', 'Meine Mutter hat nicht geglaubt, dass ich einen Brief schreibe. Ich habe ihr ein Foto geschickt.')),
    gwen: v('work', 'sea',
        x('Ben Gwen, Pembrokeshire’da yengeç ve ıstakoz avlarım. Teknem küçük, hava tahminim iyidir.', 'I am Gwen and I catch crab and lobster in Pembrokeshire. My boat is small and my weather sense is good.', 'Ich bin Gwen und fange in Pembrokeshire Krabben und Hummer. Mein Boot ist klein, mein Gespür fürs Wetter gut.'),
        x('Bugün teknenin yanından yunus geçti. Size yazmadan edemedim.', 'A dolphin swam past the boat today. I had to tell you.', 'Heute ist ein Delfin am Boot vorbeigeschwommen. Das musste ich Ihnen schreiben.')),
    sarah: v('work', 'land',
        x('Ben Sarah, Kent’te çilek yetiştiriyorum. Çilek sabırsızdır, bir gün beklersen küser.', 'I am Sarah and I grow strawberries in Kent. Strawberries are impatient: wait a day and they sulk.', 'Ich bin Sarah und baue in Kent Erdbeeren an. Erdbeeren sind ungeduldig: Wartet man einen Tag, sind sie beleidigt.'),
        x('Kırmızı leke çilek reçeli. Lütfen kanıt olarak kullanmayın.', 'The red stain is strawberry jam. Please do not use it as evidence.', 'Der rote Fleck ist Erdbeermarmelade. Bitte nicht als Beweismittel verwenden.')),
    jamie: v('work', 'sea',
        x('Ben Jamie, Brighton plajında cankurtaranım. İşim denize bakmak, o yüzden değişikliği ilk ben görürüm.', 'I am Jamie, a lifeguard on Brighton beach. My job is to watch the sea, so I am the first to notice when it changes.', 'Ich bin Jamie, Rettungsschwimmer am Strand von Brighton. Mein Beruf ist, aufs Meer zu schauen, deshalb sehe ich Veränderungen zuerst.'),
        x('Zarftan kum dökülürse bizim plajdandır, hatıra kalsın.', 'If sand falls out of the envelope, it is from our beach. Keep it as a souvenir.', 'Falls Sand aus dem Umschlag rieselt: Der ist von unserem Strand. Behalten Sie ihn als Andenken.')),
    siobhan: v('neat', 'town',
        x('Ben Siobhán, Derry’de öğretmenim. Adım “Şivon” diye okunur, herkes sorar, baştan söyleyeyim.', 'I am Siobhán, a teacher in Derry. It is pronounced “shi-VAWN”; everyone asks, so I will get that out of the way.', 'Ich bin Siobhán, Lehrerin in Derry. Man spricht es „Schiwoon“ aus; alle fragen, also sage ich es gleich.'),
        x('Öğrencilerim cevabınıza not vereceğimi sanıyor. Vermeyeceğim. Belki.', 'My pupils think I will grade your reply. I will not. Probably.', 'Meine Schüler glauben, ich benote Ihre Antwort. Das tue ich nicht. Wahrscheinlich.')),
    declan: v('old', 'sea',
        x('Ben Declan, Fermanagh göllerinde olta atarım. Balık tutmak bahane, asıl iş suya bakmak.', 'I am Declan and I fish the lakes of Fermanagh. The fishing is an excuse; the real work is looking at the water.', 'Ich bin Declan und angle an den Seen von Fermanagh. Das Angeln ist ein Vorwand, eigentlich schaue ich aufs Wasser.'),
        x('Dün şu kadar bir turna balığı tuttum. Mektupta gösteremiyorum ama inanın.', 'Yesterday I caught a pike this big. I cannot show you in a letter, but believe me.', 'Gestern habe ich einen so großen Hecht gefangen. Im Brief kann ich es nicht zeigen, aber glauben Sie mir.')),
};

/** Opens every letter after a citizen's first, in place of the introduction. */
export const AGAIN: LocalizedText = x('Yine ben yazıyorum, kusura bakmayın.', 'It is me again. I hope you do not mind.', 'Ich bin es noch einmal. Ich hoffe, das stört Sie nicht.');

export interface LetterPart {
    body: LocalizedText;
    /** The underlined sentence. Missing where the event or project brings its own. */
    line?: LocalizedText;
}

type Mood = Extract<LetterKind, 'cleanGood' | 'cleanBad' | 'happyBad'>;

/** Letters about how things are going, by what the writer sees every day. */
export const MOOD_LETTERS: Record<Mood, Record<Outlook, LetterPart>> = {
    cleanGood: {
        sea: {
            body: x('Bu sabah suya baktım ve dibini gördüm. Yıllardır olmayan bir şeydi. İşi gücü bıraktım, bir süre öylece durup baktım.', 'This morning I looked into the water and saw the bottom. That has not happened in years. I put my work down and just stood there for a while.', 'Heute Morgen habe ich ins Wasser geschaut und den Grund gesehen. Das gab es seit Jahren nicht. Ich habe die Arbeit liegen lassen und einfach eine Weile geschaut.'),
            line: x('Su yeniden berrak. Ne yapıyorsanız devam edin.', 'The water is clear again. Whatever you are doing, keep doing it.', 'Das Wasser ist wieder klar. Was immer Sie tun, machen Sie weiter.'),
        },
        land: {
            body: x('Dün akşam dere kenarında kurbağa sesi duydum. Çocukken her gece duyardık, sonra bir yıl sustular ve kimse nedenini sormadı. Komşuyu da çağırdım, ikimiz oturup dinledik.', 'Last night I heard frogs by the stream. When I was a child we heard them every night, then one year they went quiet and nobody asked why. I called my neighbour over and we sat and listened.', 'Gestern Abend habe ich am Bach Frösche gehört. Als Kind hörten wir sie jede Nacht, dann wurden sie eines Jahres still, und niemand fragte, warum. Ich habe den Nachbarn geholt, und wir saßen da und hörten zu.'),
            line: x('Dere de toprak da toparlanıyor. Ne yapıyorsanız devam edin.', 'The stream and the soil are recovering. Whatever you are doing, keep doing it.', 'Der Bach und der Boden erholen sich. Was immer Sie tun, machen Sie weiter.'),
        },
        town: {
            body: x('Bu sabah pencereyi açtım ve kapatmayı unuttum. Eskiden is kokusu yüzünden açar açmaz kapatırdık. Öğleye kadar açık kalmış, kimse öksürmedi.', 'This morning I opened the window and forgot to close it. We used to shut it again at once because of the soot. It stayed open until noon and nobody coughed.', 'Heute Morgen habe ich das Fenster geöffnet und vergessen, es zu schließen. Früher machten wir es wegen des Rußes sofort wieder zu. Es stand bis mittags offen, und niemand hat gehustet.'),
            line: x('Hava değişti, herkes farkında. Ne yapıyorsanız devam edin.', 'The air has changed and everyone can tell. Whatever you are doing, keep doing it.', 'Die Luft ist anders, alle merken es. Was immer Sie tun, machen Sie weiter.'),
        },
    },
    cleanBad: {
        sea: {
            body: x('Bu sabah su garip bir renkteydi, kıyıya köpük vurmuştu. Kokusu eve kadar geliyor. Çocuklar suya girmek istedi, ilk defa izin vermedik.', 'This morning the water was a strange colour and foam had washed ashore. The smell reaches the house. The children wanted to swim, and for the first time we said no.', 'Heute Morgen hatte das Wasser eine seltsame Farbe, und am Ufer lag Schaum. Der Geruch zieht bis ins Haus. Die Kinder wollten baden, und zum ersten Mal haben wir Nein gesagt.'),
            line: x('Ömrümüzün geçtiği sudan korkar olduk. Lütfen bir şey yapın.', 'We have lived by this water all our lives, and now we fear it. Please do something.', 'Wir leben seit jeher an diesem Wasser, und jetzt macht es uns Angst. Bitte tun Sie etwas.'),
        },
        land: {
            body: x('Dere bulanık akıyor, hayvanlar suyu koklayıp geri dönüyor. Yaprakların üstünde bir toz var, silince elim kararıyor. Komşum bu yıl ekmeyeceğini söyledi.', 'The stream runs murky, and the animals sniff the water and turn away. There is dust on the leaves; when I wipe it, my hand goes black. My neighbour says he will not plant this year.', 'Der Bach ist trüb, die Tiere schnuppern am Wasser und drehen um. Auf den Blättern liegt Staub, beim Abwischen wird die Hand schwarz. Mein Nachbar sagt, dass er dieses Jahr nichts anbaut.'),
            line: x('Toprağımız elimizden gidiyor. Lütfen bir şey yapın.', 'We are losing our land. Please do something.', 'Wir verlieren unser Land. Bitte tun Sie etwas.'),
        },
        town: {
            body: x('Bir haftadır pencereleri açmıyoruz. Dışarı çıkan öksürerek dönüyor. Bizim sokakta iki aile taşınmayı konuşuyor, ben gitmek istemiyorum.', 'We have not opened the windows for a week. Whoever goes out comes back coughing. Two families on our street are talking about moving. I do not want to go.', 'Seit einer Woche öffnen wir die Fenster nicht mehr. Wer hinausgeht, kommt hustend zurück. Zwei Familien in unserer Straße reden vom Wegziehen. Ich will nicht weg.'),
            line: x('Burada nefes almak zorlaştı. Lütfen bir şey yapın.', 'It has become hard to breathe here. Please do something.', 'Hier fällt das Atmen schwer. Bitte tun Sie etwas.'),
        },
    },
    happyBad: {
        sea: {
            body: x('Dün akşam kıyıda toplandık. Yakıt pahalı, iş az. Kimse size düşman değil ama kimse umutlu da değil. Sonunda herkes sustu, dalga sesini dinledik.', 'We gathered on the shore last night. Fuel is dear and work is scarce. Nobody is against you, but nobody is hopeful either. In the end we all went quiet and listened to the waves.', 'Gestern Abend haben wir uns am Ufer getroffen. Der Treibstoff ist teuer, die Arbeit knapp. Niemand ist gegen Sie, aber Hoffnung hat auch keiner. Am Ende schwiegen alle und hörten den Wellen zu.'),
            line: x('Geçinemiyoruz. Sesimizi duyun.', 'We cannot make ends meet. Hear us.', 'Wir kommen nicht mehr über die Runden. Hören Sie uns.'),
        },
        land: {
            body: x('Masrafı yazdım, kazancı yazdım, ikisi birbirini tutmadı. Üç kere topladım. Karşı evin çocukları iş bulmak için şehre gitti, ışıkları artık yanmıyor.', 'I wrote down the costs and I wrote down the income, and they did not match. I added it up three times. The children from the house opposite left for the city to find work, and their lights no longer come on.', 'Ich habe die Kosten aufgeschrieben und die Einnahmen, und es ging nicht auf. Dreimal habe ich nachgerechnet. Die Kinder von gegenüber sind auf Arbeitssuche in die Stadt gezogen, dort brennt kein Licht mehr.'),
            line: x('Böyle giderse burada kimse kalmayacak. Sesimizi duyun.', 'If this goes on, nobody will be left here. Hear us.', 'Wenn das so weitergeht, bleibt hier niemand mehr. Hören Sie uns.'),
        },
        town: {
            body: x('Markette fiyatına bakıp geri koyanları görüyorum, eskiden bu kadar değildi. Dün mahalle toplantısında herkes aynı anda konuştu, kimse kimseyi duymadı.', 'In the shop I see people check the price and put things back. It was never like this before. At last night’s neighbourhood meeting everyone spoke at once and nobody heard anybody.', 'Im Laden sehe ich Leute, die auf den Preis schauen und die Ware zurücklegen. So war es früher nicht. Beim Nachbarschaftstreffen gestern redeten alle durcheinander, und keiner hörte zu.'),
            line: x('Yorulduk. Hiç değilse siz bizi duyun.', 'We are tired. You, at least, should hear us.', 'Wir sind müde. Hören wenigstens Sie uns.'),
        },
    },
};

/** Letters about something the player did. Two of each, so a run does not repeat itself. */
export const CAUSE_LETTERS: Record<Exclude<LetterKind, Mood>, LetterPart[]> = {
    // The underlined line is the consequence message of the event itself.
    delayed: [
        { body: x('{days} gün önce “{event}” konusunda bir karar verdiniz. O gün burada kimse bir şey fark etmedi, hayat devam etti. Dün ise herkes aynı haberi konuştu.', '{days} days ago you made a decision about “{event}”. Nobody here noticed anything that day; life went on. Yesterday everyone was talking about the same piece of news.', 'Vor {days} Tagen haben Sie über „{event}“ entschieden. An dem Tag hat hier niemand etwas gemerkt, das Leben ging weiter. Gestern sprachen alle über dieselbe Nachricht.') },
        { body: x('“{event}” konusundaki kararınızı hatırlıyor musunuz? Üzerinden {days} gün geçti. Ben unutmuştum, bu sabah haberi duyunca aklıma geldi.', 'Do you remember your decision about “{event}”? That was {days} days ago. I had forgotten it, until I heard the news this morning.', 'Erinnern Sie sich an Ihre Entscheidung zu „{event}“? Das ist {days} Tage her. Ich hatte sie vergessen, bis ich heute Morgen die Nachricht hörte.') },
    ],
    dirty: [
        { body: x('“{event}” konusunda paranın tarafını tuttunuz. Kimse bunu yüzünüze söylemedi. Ama çarşıda, kahvede, okul kapısında konuşuluyor.', 'On “{event}” you sided with the money. Nobody said it to your face. But they talk about it at the market, in the café, at the school gate.', 'Bei „{event}“ haben Sie sich für das Geld entschieden. Ins Gesicht hat es Ihnen niemand gesagt. Aber auf dem Markt, im Café und am Schultor wird darüber geredet.'),
            line: x('{days} gün önce göz yumdunuz. Biz unutmadık.', '{days} days ago you looked the other way. We have not forgotten.', 'Vor {days} Tagen haben Sie weggesehen. Wir haben es nicht vergessen.') },
        { body: x('“{event}” haberini gazeteden kestim, buzdolabının kapağına astım. Her sabah kahvaltıda görüyorum. Kızgın mıyım, bilmiyorum. Daha çok üzgünüm.', 'I cut the story about “{event}” out of the paper and stuck it on the fridge. I see it every morning at breakfast. I do not know if I am angry. Mostly I am sad.', 'Den Artikel über „{event}“ habe ich ausgeschnitten und an den Kühlschrank gehängt. Ich sehe ihn jeden Morgen beim Frühstück. Ob ich wütend bin, weiß ich nicht. Eher traurig.'),
            line: x('Parayı {days} gün önce siz aldınız. Bedelini biz ödüyoruz.', 'You took the money {days} days ago. We are the ones paying for it.', 'Das Geld haben Sie vor {days} Tagen genommen. Bezahlen müssen wir.') },
    ],
    // The underlined line comes from PROJECT_LETTERS: each regional project has its own voice.
    project: [
        { body: x('“{project}” bugün açıldı. Açıkçası inanmamıştık, “tabelayı asıp giderler” demiştik. Yanılmışız, bunu da yazmak lazım.', '“{project}” opened today. To be honest, we never believed in it; we said they would put up a sign and leave. We were wrong, and that should be put in writing too.', '„{project}“ wurde heute eröffnet. Ehrlich gesagt haben wir nicht daran geglaubt; wir dachten, die stellen ein Schild auf und verschwinden. Wir haben uns geirrt, auch das gehört aufgeschrieben.') },
        { body: x('Bugün “{project}” açıldı, ben de oradaydım. Kurdeleyi hep birlikte kestik, makas yetmedi, sıraya girdik. Eve gelir gelmez oturup size yazdım.', '“{project}” opened today and I was there. We all cut the ribbon together; there were not enough scissors, so we queued. As soon as I got home I sat down to write to you.', 'Heute wurde „{project}“ eröffnet, und ich war dabei. Wir haben das Band gemeinsam durchgeschnitten; die Scheren reichten nicht, also standen wir an. Zu Hause habe ich mich sofort hingesetzt, um Ihnen zu schreiben.') },
    ],
};

export const CLOSING: Record<'good' | 'bad', LocalizedText> = {
    good: x('Selam ve saygılarımla,', 'With warm regards,', 'Mit herzlichen Grüßen'),
    bad: x('Cevabınızı bekliyorum,', 'I am waiting for your answer,', 'Ich warte auf Ihre Antwort'),
};
