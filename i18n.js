(() => {
    const url = new URL(window.location.href);
    const isEnglish = url.searchParams.get("lang") === "en" ||
        window.location.pathname.endsWith("/en.html");

    document.addEventListener("click", event => {
        const target = event.target instanceof Element ? event.target : event.target.parentElement;
        const anchor = target?.closest("a[href]");
        if (!anchor) return;
        const label = anchor.textContent.trim().toLowerCase();

        if (label === "eng") {
            event.preventDefault();
            const englishUrl = new URL(window.location.href);
            englishUrl.searchParams.set("lang", "en");
            window.location.assign(englishUrl.href);
            return;
        }

        if (label === "wp" || label === "pl") {
            event.preventDefault();
            const polishUrl = new URL(anchor.href, window.location.href);
            polishUrl.searchParams.delete("lang");
            window.location.assign(polishUrl.href);
        }
    });

    if (!isEnglish) return;

    document.documentElement.lang = "en";

    const exactTranslations = new Map(Object.entries({
        "Projekty - Wiktoria Paszkiewicz": "Projects - Wiktoria Paszkiewicz",
        "Projekty": "Projects",
        "Projekt": "Project",
        "CV - Wiktoria Paszkiewicz": "CV - Wiktoria Paszkiewicz",
        "Bio - Wiktoria Paszkiewicz": "Bio - Wiktoria Paszkiewicz",
        "Popek - Wiktoria Paszkiewicz": "Popek - Wiktoria Paszkiewicz",
        "Baza świętych obrazków - Upadek ikony": "Holy Images Archive - Fall of an Icon",
        "Scenariusze - Upadek ikony": "Scripts - Fall of an Icon",
        "Kanały - Upadek ikony": "Channels - Fall of an Icon",
        "Interaktywna mapka - Upadek ikony": "Interactive map - Fall of an Icon",
        "Projekt - Wiktoria Paszkiewicz": "Project - Wiktoria Paszkiewicz",
        "MANIFESTO": "MANIFESTO",
        "KONTAKT": "CONTACT",
        "Najważniejsze informacje o mnie ;)": "The most important things about me ;)",
        "Otwórz Sraka w Krakowie na SoundCloud": "Open Sraka w Krakowie on SoundCloud",
        "Otwórz Manifesto 2": "Open Manifesto 2",
        "Ikona playlisty Spotify": "Spotify playlist icon",
        "Otwórz playlistę na Spotify": "Open the Spotify playlist",
        "Top Art — ranking artystów": "Top Art — artist ranking",
        "wystawy indywidualne": "solo exhibitions",
        "wystawy zbiorowe": "group exhibitions",
        "publikacje": "publications",
        "działania i projekty": "activities and projects",
        "wykształcenie": "education",
        "wybrane projekty": "selected projects",
        "projekty": "projects",
        "nawigacja": "navigation",
        "BIO": "BIO",
        "HIEROFANIA TV": "HIEROPHANY TV",
        "wybierz projekt z listy": "Choose a project from the list.",
        "PROJEKT": "PROJECT",
        "TYTUŁ PRACY": "WORK TITLE",
        "rok do uzupełnienia": "year to be added",
        "Wszystkie info w filmiku :)": "All the information is in the video :)",
        "wszystkie info w filmiku :)": "All the information is in the video :)",
        "poczekalnia": "waiting room",
        "tekst krytyczny: ontologiczna recenzja zabawek z chińczyka": "critical text: an ontological review of toys from a Chinese shop",
        "dobranoc panie jezu, howdy my wild west dream": "goodnight jesus, howdy my wild west dream",
        "upadek ikony": "fall of an icon",
        "i love america": "i love america",
        "i love america and america loves me": "i love america and america loves me",
        "moje martwe zwierzątka": "my dead pets",
        "modlę się za konsumpcjonizm (12h perfo)": "i pray for consumerism (12-hour performance)",
        "podręcznik obsługi siebie": "self-help manual",
        "PATO PRZEDSZKOLE": "pato-kindergarten",
        "OKUPACJA GALERII WOZOWNIA": "OCCUPATION OF WOZOWNIA GALLERY",
        "ZNIKAJĄCY KLUB x ZETO": "VANISHING CLUB x ZETO",
        "TRUCHŁO": "CARCASS",
        "SENIOFOR - chwilami śnię, że myślę": "SENIOFOR - sometimes I dream that I think",
        "DIAGNOZA: KOBIETA": "DIAGNOSIS: WOMAN",
        "ŻYCIE JEST NOWELĄ": "LIFE IS A NOVEL",
        "girl's world": "girl's world",
        "puste mieszkanie po imprezie, a ja przeżywam katharsis": "an empty apartment after a party, and I'm experiencing catharsis",
        "acconci_aktualizacja": "acconci_update",
        "kontr-komunikat: ulotki farmaceutyczne": "counter-message: pharmaceutical leaflets",
        "wesele_y2k": "wedding_y2k",
        "eksperymenty z pomidorem": "experiments with a tomato",
        "morze": "sea",
        "stratyfikacja": "stratification",
        "córka TAKIEJ! matki": "daughter of THAT kind of mother",
        "las": "forest",
        "projekt designair": "designair project",
        "kibol": "hooligan",
        "unia europejska każe nam jeść robaki!!!": "the european union wants us to eat bugs!!!",
        "UPADEK IKONY": "fall of an icon",
        "wybrane projekty": "selected projects",
        "pato-przedszkole": "pato-kindergarten",
        "ranking artystów": "artist ranking",
        "hierofania tv": "hierophany tv",
        "strona glowna": "home page",
        "lata projektow": "project years",
        "Opis projektu": "Project description",
        "opis projektu": "project description",
        "Dokumentacja projektu": "Project documentation",
        "opis": "description",
        "wystawy": "exhibitions",
        "Odtwórz Nasze Męskie Radio": "Play Our Men's Radio",
        "Kliknij, aby odtworzyć Nasze Męskie Radio": "Click to play Our Men's Radio",
        "Nasze Męskie Radio": "Our Men's Radio",
        "Magazyn MEN — przewracaj strony przeciągając ich narożniki": "MEN Magazine — turn pages by dragging their corners",
        "INTERAKTYWNA MAPKA": "INTERACTIVE MAP",
        ">>> SCENARIUSZE <<<": ">>> SCRIPTS <<<",
        "Przejdź do telegazety projektu Upadek ikony": "Go to the Fall of an Icon project teletext",
        "OBIEKT MONSTRANCJA": "THE MONSTRANCE OBJECT",
        "MONSTRANCJA": "MONSTRANCE",
        "PERSONALNA INHALACJA": "PERSONAL INHALATION",
        "smog krakowski/smok wawelski": "Krakow smog / Wawel Dragon",
        "CERAMICZNA PRACA AIR ON MARS?": "CERAMIC WORK AIR ON MARS?",
        "Flaga i orzeł": "Flag and eagle",
        "współautorzy": "co-creators",
        "współautorka": "co-creator",
        "publikacja": "publication",
        "technika": "medium",
        "rok powstania": "year created",
        "data powstania": "date created",
        "współautor": "co-creator",
        "wideo": "video",
        "tekst, wideo": "text, video",
        "tekst, wideo, performans dokamerowy": "text, video, on-camera performance",
        "instalacja site-specific, fotografia": "site-specific installation, photography",
        "dokumentacja foto + wideo performansu": "photo and video documentation of a performance",
        "wideopoezja": "video poetry",
        "fotografia": "photography",
        "dokumentacja fotograficzna interwencji": "photographic documentation of an intervention",
        "cykl fotografik": "photographic series",
        "magazyn/zin, plakaty A1, odtwarzacz mp3": "magazine/zine, A1 posters, MP3 player",
        "prezentacja PowerPoint2007, dokumentacja wideo bez dźwięku": "PowerPoint 2007 presentation, silent video documentation",
        "stream art": "stream art",
        "animacja 3d": "3D animation",
        "obiekt, zin": "object, zine",
        "książka w formie segregatora, strony w formacie A4": "binder-format book, A4 pages",
        "interaktywna mapka": "interactive map",
        "dokumentacja wideo": "video documentation",
        "dokumentacja procesu": "process documentation",
        "własną metodą": "using my own method",
        "DEFINICJA": "DEFINITION",
        "Festiwal": "Festival",
        "festiwal": "festival",
        "Festiwalu": "Festival",
        "festiwalu": "festival",
        "wystawę": "exhibition",
        "wystawach": "exhibitions",
        "ul. Półwiejska 42": "42 Półwiejska Street",
        "GO LOCAL Poznań Design Festiwal": "GO LOCAL Poznan Design Festival",
        "wystawa Ab OVO 2026": "Ab OVO 2026 exhibition",
        "Otwórz": "Open",
        "Czytaj": "Read",
        "Scenariusz 1": "Script 1",
        "Scenariusz 2": "Script 2",
        "Scenariusz": "Script",
        "Menu kanałów Upadku ikony": "Fall of an Icon channel menu",
        "Kanały": "Channels",
        "Nagłówek telegazety": "Teletext header",
        "Drobne ogłoszenia i ogłoszenia SMS": "Classifieds and SMS notices",
        "Drobne ogłoszenia i powrót do ikony": "Classifieds and return to the icon",
        "Jezusowy blok reklamowy": "Jesus-themed ad break",
        "Święte obrazki slide show": "Holy images slideshow",
        "2023": "2023",
        "Własną metodą.": "Using my own method.",
        "Pierwszy etap // KWERENDA": "Stage One // RESEARCH",
        "Drugi etap // KLASYFIKACJA": "Stage Two // CLASSIFICATION",
        "Trzeci etap // WYBÓR utworu do AKTUALIZACJI": "Stage Three // SELECTING A WORK FOR THE UPDATE",
        "Czwarty etap // AKTUALIZACJA": "Stage Four // THE UPDATE",
        "KWERENDA": "RESEARCH",
        "ustawka": "fight",
        "definicja słowa \"stratyfikacja\"": "definition of the word “stratification”",
        "scenariusze": "scripts",
        "Kanały projektu": "Project channels",
        "interaktywna mapka": "interactive map",
        "wróć do projektów": "back to projects",
        "wróć na stronę główną": "back to the homepage",
        "powrót do projektów": "back to projects",
        "telegazeta": "teletext",
        "cv do pobrania": "download CV",
        "piosenka o mnie ▶": "a song about me ▶",
        "wyłącz piosenkę ■": "turn off the song ■",
        "witam na mojej stronie": "welcome to my website",
        "występuję również pod pseudonimem": "I also perform under the alias",
        "lubę robić wideo a mój pies nazywa się": "I like making videos, and my dog's name is",
        "lubię robić wideo a mój pies nazywa się": "I like making videos, and my dog's name is",
        "dokumentacja wideo projektu": "project video documentation",
        "Pozostałe zdjęcia projektu": "Other project photos",
        "pozostałe zdjęcia projektu": "other project photos",
        "Ładowanie magazynu…": "Loading the magazine…",
        "Otwórz magazyn w osobnej karcie": "Open the magazine in a new tab",
        "Przeciągnij lub kliknij narożnik strony, aby ją przewrócić.": "Drag or click a page corner to turn the page.",
        "Nie udało się uruchomić animowanego magazynu. Otwórz PDF w osobnej karcie.": "The animated magazine could not be started. Open the PDF in a new tab.",
        "Nie udało się załadować animowanego magazynu. Otwórz PDF w osobnej karcie.": "The animated magazine could not be loaded. Open the PDF in a new tab.",
        "Nie udało się odtworzyć pliku audio.": "The audio file could not be played.",
        "Nie udało się wczytać pliku audio.": "The audio file could not be loaded.",
        "Wybierz projekt z listy.": "Choose a project from the list.",
        "strona główna": "homepage",
        "zdjęcie": "photo",
        "Wystawa": "Exhibition",
        "wystawa": "exhibition",
        "Plakat": "Poster",
        "Tekst": "Text",
        "Podgląd": "Preview",
        "Otwórz PDF w osobnej karcie": "Open the PDF in a new tab",
        "Zamknij okno": "Close window",
        "Hasła manifesto": "Manifesto keywords",
        "WIDEO": "VIDEO"
    }));

    const phraseTranslations = [
        ["Aktualnie studiuję w Krakowie na Wydziale Intermediów Akademii Sztuk Pięknych oraz Psychologię Stosowaną na Uniwersytecie Jagiellońskim, jednak #GórnikWałbrzych na zawsze w moim sercu", "I am currently studying Intermedia at the Jan Matejko Academy of Fine Arts and Applied Psychology at Jagiellonian University in Krakow, but #GornikWalbrzych will always have my heart"],
        ["Uwielbiam poruszać tematy popkultury, religii, stereotypów płciowych i konsumpcjonizmu, które zawieram w rozmaitych eksperymentach z pogranicza sztuki. Głównie tworzę krótkie formy wideo. Inspiruje się TikTokiem, programami w TV i streamami Generatora Frajdy.", "I love exploring pop culture, religion, gender stereotypes, and consumerism through experiments at the intersection of art. I mainly create short-form videos, drawing inspiration from TikTok, TV shows, and Generator Frajdy streams."],
        ["Brałam udział w wystawach w Warszawie, Krakowie, Wrocławiu, Gdańsku, Poznaniu i Łodzi.", "My work has been exhibited in Warsaw, Krakow, Wroclaw, Gdansk, Poznan, and Lodz."],
        ["w moim sercu", "in my heart"],
        ["upadek ikony", "fall of an icon"],
        ["świętych obrazków", "holy images"],
        ["jestem artystką intermedialną, dlatego to tak wygląda sr", "I'm an intermedia artist, which is why my website looks like this"],
        ["oraz", "and"],
        ["(IG)", "(Instagram)"],
        ["(SC)", "(SoundCloud)"],
        ["(wystawa", "(exhibition"],
        ["w ramach", "as part of"],
        ["wystawa dyplomu licencjackiego realizowanego", "bachelor's degree exhibition developed"],
        ["wystawa dyplomu licencjackiego realizowanego w Pracowni Transmediów na Wydziale Intermediów Akademii Sztuk Pięknych im. Jana Matejki w Krakowie, Kamienica Hipolitów oddział Muzeum Krakowa", "bachelor's degree exhibition developed at the Transmedia Studio, Faculty of Intermedia, Jan Matejko Academy of Fine Arts in Krakow, at Hipolit House, a branch of the Museum of Krakow"],
        ["w ramach Festiwalu Młodych Twórców 2023, SCKM KRAKÓW", "as part of the 2023 Young Artists Festival, SCKM Krakow"],
        [", w ramach Art of Freedom Jazz Festiwal, Gdańsk", ", as part of the Art of Freedom Jazz Festival, Gdansk"],
        [", Galeria Sztuki Współczesnej BWA Katowice", ", BWA Katowice Gallery of Contemporary Art"],
        [", wystawa poplenerowa, Festiwal FAMA 56, Świnoujście", ", post-residency exhibition, FAMA Festival 56, Swinoujscie"],
        [", wystawa porezydencyjna, Toruń", ", post-residency exhibition, Torun"],
        [", galeria Curators’LAB, Poznań", ", Curators’LAB Gallery, Poznan"],
        [", Wyspa Tamka we współpracy z OKiS i BWA Wrocław", ", Wyspa Tamka in collaboration with OKiS and BWA Wroclaw"],
        [", wystawa główna Poznań Design Festiwal, Stary Browar, Poznań", ", main exhibition of the Poznan Design Festival, Stary Browar, Poznan"],
        [", dwunastogodzinna prezentacja performansów podsumowująca warsztaty Laboratorium Percepcji, Piekarnia - Centrum Sztuk Performatywnych Instytutu im. Jerzego Grotowskiego, Wrocław", ", a twelve-hour performance showcase concluding the Perception Lab workshops at Piekarnia – Centre for Performing Arts of the Grotowski Institute, Wroclaw"],
        [", Prześwit, Warszawa", ", Prześwit Gallery, Warsaw"],
        [", Galeria Dług, Poznań", ", Dług Gallery, Poznan"],
        ["w ramach Cracow Art Week KRAKERS, Galeria Labirynt, Kraków", "as part of Cracow Art Week KRAKERS, Labirynt Gallery, Krakow"],
        [", Mała Zbrojownia, Gdańsk", ", Mała Zbrojownia, Gdansk"],
        ["w ramach festiwalu Fringe Warszawa, Windowlicker - Nowy Bazar Różyckiego, Warszawa", "as part of the Fringe Warsaw festival, Windowlicker – Nowy Bazar Różyckiego, Warsaw"],
        ["w ramach festiwalu Eco Make Stories, Galeria Hol, Łódź", "as part of the Eco Make Stories festival, Hol Gallery, Lodz"],
        [", Galeria Opcja, Kraków", ", Opcja Gallery, Krakow"],
        ["w ramach Studenckiego Tygodnia Sztuki, HEVRE, Kraków", "as part of Student Art Week, HEVRE, Krakow"],
        ["pokaz specjalny w ramach wydarzenia IMPACT'23, Poznań", "special presentation as part of IMPACT'23, Poznan"],
        ["w ramach podsumowania warsztatów DesignAIR w School of Form Uniwersytet, Warszawa", "as part of the DesignAIR workshop showcase at the School of Form, Warsaw"],
        ["członkostwo w Stowarzyszeniu", "member of the Association"],
        ["2026-teraz", "2026–present"],
        ["praktyki zawodowe w Ośrodku Dokumentacji Sztuki Tadeusza Kantora", "professional internship at the Tadeusz Kantor Art Documentation Centre"],
        ["dot. sztuki performans", "on performance art"],
        ["Instytut im. Jerzego Grotowskiego", "Grotowski Institute"],
        ["udział w odtworzeniu", "participation in the recreation of"],
        ["performans organizowany przez Akademię Sztuk Pięknych im. Jana Matejki w Krakowie", "a performance organized by the Jan Matejko Academy of Fine Arts in Krakow"],
        ["Rynek Główny Kraków", "Main Market Square, Krakow"],
        ["Cracow Art Week", "Cracow Art Week"],
        ["Szkoły", "schools"],
        ["Uniwersytetu SWPS", "SWPS University"],
        ["firmami", "companies"],
        ["Cricoteką", "Cricoteka"],
        ["Cricotekę", "Cricoteka"],
        ["Młodzieży Akademickiej", "Academic Youth"],
        ["Festiwalu Artystycznego Młodzieży Akademickiej", "Academic Youth Art Festival"],
        ["Stary Browar", "Stary Browar"],
        ["GO LOCAL", "GO LOCAL"],
        ["Studiuję", "I study"],
        ["Wydziałem Intermediów", "Faculty of Intermedia"],
        ["ASP w Krakowie", "Academy of Fine Arts in Krakow"],
        ["ASP Kraków", "Academy of Fine Arts in Krakow"],
        ["Warszawa", "Warsaw"],
        ["Kraków", "Krakow"],
        ["Poznań", "Poznan"],
        ["Wrocław", "Wroclaw"],
        ["Łódź", "Lodz"],
        ["Gdańsk", "Gdansk"],
        ["warsztaty LEVEL 0 inspirowane warsztatami Mariny Abramovic", "LEVEL 0 workshops inspired by Marina Abramovic's workshops"],
        ["w ramach Pracowni Performance Wydziału Intermediów Akademii Sztuk Pięknych im. Jana Matejki w Krakowie, Zakopane", "at the Performance Studio, Faculty of Intermedia, Jan Matejko Academy of Fine Arts in Krakow, in Zakopane"],
        ["warsztaty DesignAIR obejmujące pracownie sitodruku, ceramiki oraz fotografii organizowane przez School of Form Uniwersytetu SWPS we współpracy z firmami Sizeer i Nike, Warszawa", "DesignAIR workshops in screen printing, ceramics, and photography, organized by the School of Form at SWPS University in collaboration with Sizeer and Nike, Warsaw"],
        ["warsztaty artystyczne w ramach Festiwalu Artystycznego Młodzieży Akademickiej FAMA, Świnoujście", "art workshops as part of the FAMA Academic Youth Art Festival, Swinoujscie"],
        ["- studia I stopnia: Wydział Intermediów Akademii Sztuk Pięknych im. Jana Matejki w Krakowie", " — Bachelor's studies, Faculty of Intermedia, Jan Matejko Academy of Fine Arts in Krakow"],
        ["Open Eyes Art Festiwal", "Open Eyes Art Festival"],
        ["Pałac Sztuki", "Palace of Art"],
        ["Wydział Intermediów", "Faculty of Intermedia"],
        ["Akademii Sztuk Pięknych", "Academy of Fine Arts"],
        ["Akademię Sztuk Pięknych", "Academy of Fine Arts"],
        ["Akademią Sztuk Pięknych", "Academy of Fine Arts"],
        ["Pracowni Sztuki Pojęciowej", "Conceptual Art Studio"],
        ["WYSTAWA COROCZNA WYDZIAŁU INTERMEDIÓW ASP", "ANNUAL EXHIBITION OF THE INTERMEDIA FACULTY"],
        ["SŁOŃCE SIĘ ZESTARZAŁO", "THE SUN HAS GROWN OLD"],
        ["ODDEJŚCIE", "DEPARTURE"],
        ["NÓŻ W WODZIE", "KNIFE IN THE WATER"],
        ["PATRZENIE W PRZESTRZENIE", "LOOKING INTO SPACE"],
        ["WYSTAWA TWÓRCZOŚCI STUDENCKIEJ UJ", "JAGIELLONIAN UNIVERSITY STUDENT ART EXHIBITION"],
        ["LABORATORIUM PERCEPCJI", "PERCEPTION LAB"],
        ["MANIFESTACJI ROMANTYCZNEJ", "ROMANTIC MANIFESTATION"],
        ["DesignAIR obejmujące pracownie sitodruku, ceramiki oraz fotografii", "DesignAIR workshops covering screen printing, ceramics, and photography"],
        ["inspirowane warsztatami Mariny Abramovic", "inspired by Marina Abramovic's workshops"],
        ["Czasoprzestrzeń", "Czasoprzestrzeń"],
        ["Kraków", "Krakow"],
        ["Wrocław", "Wroclaw"],
        ["Gdańsk", "Gdansk"],
        ["Poznań", "Poznan"],
        ["Łódź", "Lodz"],
        ["Warszawa", "Warsaw"],
        ["Świnoujście", "Swinoujscie"],
        ["Toruń", "Torun"],
        ["Główny", "Main"],
        ["TU możesz wkleić opis projektu.", "Project description will be added."],
        ["Tu możesz wkleić opis projektu.", "Project description will be added."],
        ["Projekt „poczekalnia” reprezentuje w sobie mnogość informacji medialnych, przekonań podzielanych przez pokolenie, trwające aktualnie w czasach tzw. „kryzysu płci”. Codzienne performowanie swojego wizerunku, nonszalanckie granie, przebieranie się, tworzenie swojej persony-maski, z jednej strony pochwalane, z drugiej wyśmiewane w mediach społecznościowych. Można przypuszczać, że ironia i humor służą nam jako mechanizmy obronne, wspomagające funkcjonowanie w świecie powierzchownych relacji i dystansu emocjonalnego.", "The project “Waiting Room” brings together the media, ideas, and beliefs shared by a generation living through what is often called a “gender crisis.” It looks at the everyday performance of identity: playing it cool, dressing up, and creating a persona or mask—behaviours both celebrated and mocked on social media. Irony and humour may serve as coping mechanisms, helping us navigate a world of superficial relationships and emotional distance."],
        ["Manifest nowej ścieżki mojej praktyki artystycznej.", "A manifesto for a new direction in my artistic practice."],
        ["Manifest nowej ścieżki mojej praktyki artystycznej, jednocześnie próba odcięcia się od przeszłych zainteresowań w pracach artystycznych (tematy religijne), która oczywiście jest w pełni niemożliwa (dyplom zawsze za mną chodzi).", "A manifesto for a new direction in my artistic practice and an attempt to move away from past interests in religious themes—something, of course, that is impossible (my degree project is always following me)."],
        ["Projekt ma charakter oniryczny, stanowiąc surrealistyczne wyobrażenie — sen o dzikim zachodzie (poprzez wykorzystanie symboliki koni oraz w autorskiej warstwie dźwiękowej).", "The project has a dreamlike character, presenting a surreal vision—a dream of the Wild West, evoked through horse symbolism and an original soundscape."],
        ["Projekt fotograficzny traktuje o środowiskach kibolskich, pochodzących z naszych rodzinnych miast. Mówi o sile tych ugrupowań, widocznej w przestrzeni miejskiej; o naszych „korzeniach”, których próbujemy się wyzbyć; i o dostrzeżeniu piękna w tym, co już dawno nauczyliśmy się ignorować.", "This photographic project explores hooligan groups from our hometowns: their visible presence and influence in urban space, the “roots” we try to shed, and the beauty in what we have long learned to ignore."],
        ["Działanie o charakterze performatywnym w skupiało się na pracy w przestrzeni lasu, poszukiwaniu relacji, zaznaczeniu swojego miejsca w tym ekosystemie. Było pierwszym zadaniem wykonywanym w ramach Pracowni Archisfery.", "This performative action focused on working in the forest, searching for relationships, and marking my place in the ecosystem. It was the first assignment for the Archisphere Studio."],
        ["CHAOS to historie o innym postrzeganiu świata, o dojrzeniu tej drugiej rzeczywistości, innych wymiarów, tego co kryje się pod powłoką codzienności. Fotografki zostały przerobione wyłącznie z użyciem krzywych RGB - dlatego projekt traktuje o zmianach percepcji otaczającego nas świata, o pokazaniu tego, co jest niedostępne dla naszej świadomości przez percepcje ludzkiego oka.", "CHAOS tells stories of seeing the world differently: glimpsing another reality, other dimensions, and what lies beneath everyday life. The photographs were edited solely with RGB curves. The project explores shifts in how we perceive the world and reveals what human vision keeps beyond our awareness."],
        ["Cykl warsztatów z fotografii, sitodruku oraz ceramiki organizowany przez School of Form Uniwersytetu SWPS w Warszawie we współpracy z firmą Sizeer i Nike. Spośród zgłoszeń do projektu, wybrano 15 młodych twórców z całej Polski, którzy przez kolejne 3 miesiące spotykali się na zjazdach weekendowych, aby realizować grupowe zadania i indywidualne projekty w temacie AIR.", "A series of photography, screen-printing, and ceramics workshops organized by the School of Form at SWPS University in Warsaw with Sizeer and Nike. Fifteen young artists from across Poland were selected to meet on weekends over three months, completing group assignments and individual projects around the theme of AIR."],
        ["Przestrzeń 3D przedstawiająca miejsce akcji oraz bohaterów słynnego dramatu Stanisława Wyspiańskiego \"Wesele\", jednak zachowana w estetyce wczesnych lat 2000, nawiązuje do zjawiska KATASTROFIZMU KOŃCA WIEKU. Termin charakterystyczny zarówno dla dekadentyzmu młodopolskiego jak i problemu y2k millenium bug.", "This 3D space depicts the setting and characters of Stanisław Wyspiański's famous play “The Wedding,” reimagined in an early-2000s aesthetic. It refers to the idea of FIN-DE-SIÈCLE CATASTROPHISM, associated both with Young Poland decadence and the Y2K millennium bug."],
        ["Praca StreamArt o charakterze performatywnym wykonana w ramach Pracowni Praktyk Strumieniowych.", "A performative StreamArt work created at the Stream Practices Studio."],
        ["Celem działania było eksperymentowanie z pojęciem GOTOWANIA, w znaczeniu dosłownym (przyrządzaniu wszelakich form wyrobów pomidorowych), jak i rozumianym jako \"tworzenie czegoś wspólnie\".", "The work experimented with the idea of COOKING, both literally (preparing different tomato-based foods) and as “making something together.”"],
        ["Nagrania powstawały w czasie rzeczywistym, wszystkie efekty specjalnie zostały wykonane w momencie nagrywania z użyciem programu vMix. Postprodukcja dotyczyła jedynie wybrania najciekawszych momentów i montażu poszczególnych klipów.", "The recordings were made in real time, with all special effects created during filming in vMix. Post-production was limited to selecting the most interesting moments and editing the clips together."],
        ["Projekt miał przede wszystkim nauczyć nas pracy wspólnej w przestrzeni studia Stream-Art. Działanie posiadało wstępny scenariusz zawierający przede wszystkim \"pomidorowy research\", jednak było głównie improwizowane.", "The project was primarily intended to teach us how to work together in a StreamArt studio. It began with a loose script—mainly “tomato research”—but was largely improvised."],
        ["Projekt i love america and america loves me jest satyrycznym obrazem USA, z perspektywy kogoś, kto nigdy tam nie był. To synteza popkulturowych informacji nt. Ameryki, naturalnie napływających do nas każdego dnia przez media społecznościowe (wiodąca rola TikToka i #I'mtooEropeanforThis).", "“I Love America and America Loves Me” is a satirical image of the United States from the perspective of someone who has never been there. It brings together the pop-cultural ideas about America that reach us daily through social media, especially TikTok and #I'mTooEuropeanForThis."],
        ["Trzonem projektu jest powyższy utwór muzyczny napisany i zmontowany przeze mnie, natomiast \"ożywiony\" (udźwiękowiony) z pomocą AI suno.", "The project centres on the song above, which I wrote and edited, then “brought to life” with sound generated using Suno AI."],
        ["\"moje martwe zwierzątka\" to interaktywna strona internetowa, która jest bazą informacji upamiętniającą tytułowe martwe zwierzęta. projekt podejmuje głównie dwa tematy - nostalgii i śmierci, które jawią się w treści, jak i w formie.", "“My Dead Pets” is an interactive website and an archive commemorating the animals named in its title. The project explores nostalgia and death through both its content and form."],
        ["to historia nie tylko o moich pupilach z przeszłości, ale również wspomnienie \"starego, wolnego internetu\".", "This is a story not only about my pets from the past, but also a memory of the “old, free internet.”"],
        ["Praca podejmuje temat przestrzeni intymnej, którą określiłam, jako relacje między mną a moimi przodkiniami: prababcią, babcią i mamą. Projekt powstał w ramach Pracowni Archisfery na Wydziale Intermediów ASP.", "The work explores intimate space, which I define through my relationships with the women who came before me: my great-grandmother, grandmother, and mother. It was created at the Archisphere Studio, Faculty of Intermedia, Academy of Fine Arts."],
        ["GIRL'S WORLD to praca intermedialna w formie prezentacji PowerPoint 2007, która ma na celu wgląd w życie \"normalnej dziewczyny\". Jest to ironiczna, groteskowa forma wyrazu odnosząca się do internetowych trendów często oznaczanych hasztagami #girlhood #girlythings #girldinner #imjustagirl. Głównym elementem pracy są zdjęcia mojej rzeczywistości, nieidealne, chaotyczne, a jednocześnie bardzo realne, bo przecież każdy ma podobne w swojej rolce aparatu. Przez ukazanie tej prawdziwej \"brudnej\" rzeczywistości, pragnę znaleźć piękno w tym, co nieestetyczne, nieprawidłowe, potoczne.", "GIRL'S WORLD is an intermedia work in the form of a PowerPoint 2007 presentation, offering a glimpse into the life of a “normal girl.” Its ironic, grotesque style responds to online trends tagged #girlhood, #girlythings, #girldinner, and #imjustagirl. The work centres on photos of my imperfect, chaotic, yet very real everyday life—the kind everyone has in their camera roll. By showing this “messy” reality, I look for beauty in what is unaesthetic, imperfect, and ordinary."],
        ["Praca brała udział w wystawie GLOW DOWN organizowanej w Windowlicker Nowy Bazar Różyckiego w ramach festiwalu Fringe Warszawa 2024.", "The work was included in GLOW DOWN at Windowlicker, Nowy Bazar Różyckiego, as part of the 2024 Fringe Warsaw festival."],
        ["na Wydziale Intermediów Akademii Sztuk Pięknych im. Jana Matejki w Krakowie", "at the Faculty of Intermedia of the Jan Matejko Academy of Fine Arts in Krakow"],
        ["wystawa poplenerowa", "post-residency exhibition"],
        ["wystawa główna", "main exhibition"],
        ["międzynarodowy cykl warsztatów i wykładów mistrzowskich", "an international series of workshops and masterclasses"],
        ["wystawa porezydencyjna", "post-residency exhibition"],
        ["wystawy wybranych dyplomów ASP", "an exhibition of selected Academy of Fine Arts degree projects"],
        ["wystawa", "exhibition"],
        ["magazyn", "magazine"],
        ["wystawa wybranych dyplomów ASP", "an exhibition of selected Academy of Fine Arts degree projects"],
        ["w ramach festiwalu", "as part of the festival"],
        ["w ramach Festiwalu", "as part of the Festival"],
        ["w ramach podsumowania warsztatów", "as part of the workshop showcase"],
        ["ilustracja dla", "illustration for"],
        ["członkostwo w Stowarzyszeniu", "member of the"],
        ["praktyki zawodowe w", "professional internship at"],
        ["udział w odtworzeniu", "participation in the recreation of"],
        ["warsztaty", "workshops"],
        ["organizowany przez", "organized by"],
        ["organizowana przez", "organized by"],
        ["we współpracy z", "in collaboration with"],
        ["we współpracy", "in collaboration"],
        ["występowała w ramach", "was presented as part of"],
        ["obejmujące pracownie sitodruku, ceramiki oraz fotografii", "including screen-printing, ceramics, and photography workshops"],
        ["we współpracy z firmami", "in collaboration with companies"],
        ["School of Form Uniwersytetu SWPS", "School of Form at SWPS University"],
        ["warsztaty artystyczne", "art workshops"],
        ["organizowane przez", "organized by"],
        ["Wydziałem Intermediów", "Faculty of Intermedia of the"],
        [" i ", " and "],
        ["Festiwalu Artystycznego Młodzieży Akademickiej", "Academic Youth Art Festival"],
        ["Akademii Sztuk Pięknych im. Jana Matejki w Krakowie", "Jan Matejko Academy of Fine Arts in Krakow"],
        ["dokumentacja foto + wideo performansu", "photo and video documentation of a performance"],
        ["interaktywna strona internetowa / dokumentacja wideo (8:22)", "interactive website / video documentation (8:22)"],
        ["to projekt hipertekstualnej narracji wykonany w ramach Pracowni Transmediów ASP Kraków, który eksploruje 3 definicje ikony, jako tradycyjnej ikony chrześcijańsko-bizantyjskiej, ikony popkultury oraz ikonki komputerowej.", "is a hypertext narrative project created at the Transmedia Studio of the Academy of Fine Arts in Krakow. It explores three definitions of an icon: the traditional Christian-Byzantine icon, the pop-culture icon, and the computer icon."],
        ["Zakres zainteresowania przedstawia", "The scope of the project is presented in"],
        ["wraz z linkami źródłowymi, rozszerzającymi dane pojęcia i zjawiska.", "along with source links that expand on these concepts and phenomena."],
        ["Projekt składa się z obiektu MONSTRANCJA stworzonego z odpadów elektronicznych oraz 5 krótkich form wideo, mówiących o rozmaitych upadłych ikonach - od telewizji po archetypy ról płciowych, symbolizowane przez postaci z nostalgicznych gier komputerowych. Do \"ożywienia\" napisanych przeze mnie tekstów, czyli stworzenia warstwy dźwiękowej filmików użyłam AI. Takie działanie ma skłaniać do dyskusji o zasadności użycia AI, szczególnie w kontekście artystyczno-muzycznym, ale i objawia nam NOWĄ IKONĘ, która podobnie jak pozostałe, może bardzo szybko upaść. Problematykę prac audiowizualnych poszerzają załączone", "The project consists of MONSTRANCJA, an object made from electronic waste, and five short videos about various fallen icons—from television to gender-role archetypes represented by characters from nostalgic computer games. I used AI to “bring to life” the texts I wrote by creating soundtracks for the videos. This approach invites discussion about the use of AI, particularly in art and music, while also revealing a NEW ICON that, like the others, may quickly fall. The accompanying scripts further explore the audiovisual works."],
        ["Poszukując inspiracji, stworzyłam również", "I was also inspired to create"],
        ["czyli fotografie, grafiki, internetowe przedstawienia Jezusa, które stanowią dla mnie współczesną, mocno zdeformowaną formę ikony (bizantyjskiej).", "photographs, graphics, and online depictions of Jesus that I see as a contemporary, highly distorted form of the (Byzantine) icon."],
        ["na koniec wideo dokumentacja z kościelnym akcentem", "Finally, video documentation with a church accent."],
        ["bazę", "an archive of"],
        ["Całość projektu umieściłam w", "I assembled the entire project in a"],
        ["segregatorze", "binder"],
        ["gdzie znajdują się \"święte obrazki\", prace pisemne oraz kody QR, prowadzące do materiałów wideo. Taka forma ma przypominać nostalgiczne kolekcjonowanie karteczek z ulubionymi postaciami z popkultury (dziecięcymi ikonami). Możliwa jest wymiana karteczek (najlepiej na brokatowe), dodanie nowych, zmiana miejsc, pełna dowolność w obcowaniu z projektem!", "containing “holy images,” written works, and QR codes linking to videos. This format recalls the nostalgic collecting of cards featuring favourite pop-culture characters (childhood icons). The cards can be traded (ideally for glittery ones), added, rearranged—the project invites complete freedom of interaction!"],
        ["Natomiast tych, preferujących formy elektroniczne, zapraszam do kliknięcia na telewizor i eksploracji ikonicznych kanałów UPADKU IKONY!", "Those who prefer digital formats are invited to click the television and explore the iconic channels of fall of an icon!"],
        ["w ramach wydarzenia", "as part of the event"],
        ["zespół Wyspa Tamka", "the Wyspa Tamka team"],
        ["Interaktywna mapka projektu IKONA", "Interactive map for the fall of an icon project"],
        ["Festiwalu Młodych Twórców 2023", "2023 Young Artists Festival"],
        ["Design Festiwal", "Design Festival"],
        ["SCKM KRAKÓW", "SCKM Krakow"],
        ["ul. Głogowska 10", "Głogowska Street 10"],
        ["ul. Chodakowska 19/31", "Chodakowska Street 19/31"],
        ["ul. Tramwajowa 1-3", "Tramwajowa Street 1–3"],
        ["ul. Brzozowa 9", "Brzozowa Street 9"],
        ["ul. Wietora 13", "Wietora Street 13"],
        ["ul. Półwiejska 42", "Półwiejska Street 42"],
        [" jest satyrycznym obrazem USA, z perspektywy kogoś, kto nigdy tam nie był. To synteza popkulturowych informacji nt. Ameryki, naturalnie napływających do nas każdego dnia przez media społecznościowe (wiodąca rola TikToka i #I'mtooEropeanforThis).", " is a satirical take on the United States from the perspective of someone who has never been there. It synthesizes pop-cultural ideas about America that reach us daily through social media, especially TikTok and #I'mTooEuropeanForThis."],
        ["Trzonem projektu jest powyższy utwór muzyczny napisany i zmontowany przeze mnie, natomiast \"ożywiony\" (udźwiękowiony) z pomocą AI suno.", "The project centres on the song above, which I wrote and edited, then “brought to life” with sound generated using Suno AI."],
        ["W formie nieukończonej dostępna jest również strona internetowa, która w założeniu miała pozwalać na eksploracje mojej wersji delirycznego Nowego Jorku.", "An unfinished website is also available; it was intended to let visitors explore my version of a delirious New York."],
        ["Projekt inspirowany jest znanym działaniem Josepha Boysa", "The project is inspired by Joseph Beuys's well-known work"],
        [" oraz innymi pracami artsystów związanych z NYC.", " and other works by artists associated with New York City."],
        ["fotografia, ceramika, sitodruk", "photography, ceramics, screen printing"],
        ["wideo, autorski utwór udźwiękowiony z użyciem AI SUNO", "video, original music scored using Suno AI"],
        ["pokaz specjalny", "special presentation"],
        ["w School of Form Uniwersytet SWPS", "at the School of Form, SWPS University"],
        ["Cykl warsztatów z fotografii, sitodruku oraz ceramiki organizowany przez School of Form Uniwersytetu SWPS w Warszawie we współpracy z firmą Sizeer i Nike.", "A series of photography, screen-printing, and ceramics workshops organized by the School of Form at SWPS University in Warsaw in collaboration with Sizeer and Nike."],
        ["Spośród zgłoszeń do projektu, wybrano 15 młodych twórców z całej Polski, którzy przez kolejne 3 miesiące spotykali się na zjazdach weekendowych, aby realizować grupowe zadania i indywidualne projekty w temacie AIR.", "Fifteen young artists from across Poland were selected to take part. Over the next three months, they met on weekends to complete group assignments and individual projects exploring AIR."],
        ["/fotografia/", "/photography/"],
        ["/sitodruk/", "/screen printing/"],
        ["/ceramika/", "/ceramics/"],
        ["A co dla ciebie jest powietrzem?", "What does air mean to you?"],
        ["W odpowiedzi na powyższe pytanie uczestnicy projektu zapozowali z przedmiotami, które są dla nich szczególnie ważne, stale im towarzyszące i wiążą się z pozytywnymi emocjami — te drobne rzeczy są niczym niezbędny do życia tlen, bez którego codzienność byłaby niemożliwa do przetrwania.", "In response to this question, participants posed with objects that are especially important to them, always close by, and associated with positive emotions. These small things are like the oxygen essential to life, without which everyday life would be impossible."],
        ["Natomiast moim „powietrzem” są kontakty społeczne – które symbolizują uwiecznieni na zdjęciach przyjaciele. Swoim dziełem chcę powiedzieć odbiorcom: każdy z osobna jest inhalatorem dla innych, wspomagamy się wzajemnie samą swoją obecnością.", "For me, “air” means social connection, represented by the friends captured in the photographs. Through this work, I want to tell viewers that each of us is an inhaler for others—we support one another simply by being present."],
        ["Komentarz stanu krakowskiego powietrza, jak i nastrojów panujących w mieście pod postacią sławnego symbolu.", "A comment on Krakow's air quality and the city's mood, represented through its famous symbol."],
        ["Praca przedstawia właściwości destrukcyjne i korozyjne powietrza. Wyżłobienia symbolizują działanie powietrza, wieloletnie formowanie skał. Z kolei widoczne niedoskonałości budzą skojarzenia z rdzą, która powstaje wskutek korozji. Uwypuklenia i gładkie fragmenty przypominają, że powietrze to zarówno siła, jak i delikatność.", "The work depicts air's destructive and corrosive properties. The grooves represent the effects of air and the slow formation of rock over many years. Visible imperfections evoke rust caused by corrosion, while raised and smooth areas suggest that air is both forceful and gentle."],
        ["Warszawie", "Warsaw"],
        ["firmą", "company"],
        ["SEMIOFOR - chwilami śnię, że myślę", "SEMIOFOR - sometimes I dream that I think"],
        ["ZNIKAJĄCY KLUB x ZETO", "VANISHING CLUB x ZETO"],
        ["Galeria Labirynt", "Labirynt Gallery"],
        ["galeria Prześwit", "Prześwit Gallery"],
        ["ul. ", "Street "],
        ["W tle wykorzystany został utwór", "The background music is"],
        ["autorstwa Andrzeja Trzaskowskiego – ojca Rafała Trzaskowskiego, którego nazwisko bardzo często pada w przytoczonym reportażu.", "by Andrzej Trzaskowski—father of Rafał Trzaskowski, whose name is frequently mentioned in the report."],
        ["Projekt dotyka problemu manipulacji w mediach, szczególnie widocznej w propagandowych reportażach TVP w 2023 roku, które często stawały się powodem wielu sporów wewnątrz polskich rodzin.", "The project addresses media manipulation, particularly visible in TVP's 2023 propaganda reports, which often sparked disputes within Polish families."],
        ["Performans odnosi się do konkretnego reportażu Wiadomości TVP z dnia 20 lutego 2023 roku, który był ponownie wyświetlany jeszcze przez kolejny miesiąc. Ma podjąć dialog, zwrócić uwagę na działania telewizji polskiej, zakłamanie, manipulację i chęć wywołania podziałów i konfliktów.", "The performance refers to a specific TVP News report from 20 February 2023, which continued to be rebroadcast for another month. It seeks to open a dialogue and draw attention to Polish television's actions, falsehoods, manipulation, and attempts to create divisions and conflict."],
        ["W tle wykorzystany został utwór Transformation autorstwa Andrzeja Trzaskowskiego – ojca Rafała Trzaskowskiego, którego nazwisko bardzo często pada w przytoczonym reportażu.", "The piece uses “Transformation” by Andrzej Trzaskowski—the father of Rafał Trzaskowski, whose name is frequently mentioned in the report."],
        ["Projekt fotograficzny traktuje o środowiskach kibolskich, pochodzących z naszych rodzinnych miast.", "This photographic project explores hooligan groups from our hometowns."],
        ["Siła fizyczna w bójkach, zamieszkach, rozbojach.", "Physical strength in fights, riots, and acts of violence."],
        ["Siła psychiczna w słowach, ubiorze, wizerunku.", "Psychological strength in words, clothing, and image."],
        ["Codzienność miejsc, z których pochodzimy, a o których zapominamy.", "The everyday life of the places we come from and eventually forget."],
        ["Podział. Odcięcie. Wyparcie.", "Division. Separation. Denial."],
        ["Mówi o sile tych ugrupowań, widocznej w przestrzeni miejskiej.", "It speaks of the groups' strength as seen in urban space."],
        ["Mówi o naszych „korzeniach”, których próbujemy się wyzbyć.", "It speaks of the “roots” we try to shed."],
        ["Mówi o dostrzeżeniu piękna w tym, co już dawno nauczyliśmy się ignorować.", "It speaks of finding beauty in what we have long learned to ignore."],
        ["Aktualizacja pracy „Theme Song” Vito Acconciego z 1973 roku wykonana w ramach Pracowni Sztuki Pojęciowej. Założeniem działania było zachowanie idei artysty oraz oryginalnej treści wideo, przy modyfikacji kontekstem.", "An update of Vito Acconci's 1973 work “Theme Song,” created for the Conceptual Art Studio. The aim was to preserve the artist's idea and the original video content while changing its context."],
        ["Wybór 3 prac artystycznych o charakterze sztuki pojęciowej/konceptualnej.", "Selecting three artworks associated with conceptual art."],
        ["Dokonanie wartościowania wszystkich prac przywołanych przez koleżanki i kolegów z roku.", "Evaluating all the works brought up by my classmates."],
        ["Najistotniejsza jest zmiana płci performera, co znacząco wpływa na odbiór pracy. Dodatkowo nowa forma została osadzona w przestrzeni mediów społecznościowych, gdzie do efektywnego odbioru, niezbędnym było skrócenie czasu trwania wideo (do kilkunastu sekund/max. minuty), format 9:16 oraz użycie masy popularnych filtrów.", "The most significant change is the performer's gender, which substantially affects how the work is received. The new version is also situated within social media, where effective viewing required a shorter video (a few seconds to a minute at most), a 9:16 format, and the use of many popular filters."],
        ["Aktualnie studiuję w Krakowie", "I am currently studying in Krakow"],
        ["Najistotniejsza jest zmiana", "The most significant change is"],
        ["W klasycznej formie \"reklamy jedzenia\" umieściłam absurdalne produkty spożywcze z wykorzystaniem wizerunku Jezusa. Prosty spot ma nasuwać refleksję o drodze od majestatycznych, świętych ikon obecnych jedynie w miejscach sakralnych, do konsumpcjonistycznych obiektów, wyśmiewających często boską postać.", "In the familiar format of a food commercial, I featured absurd food products using the image of Jesus. The simple advert invites reflection on the shift from majestic holy icons found only in sacred spaces to consumer goods that often mock the divine figure."],
        ["TELEZAKUPY HEAVENLY DEALS 24H inspirowane programem \"Telezakupy Mango\", jako przykład upadłej ikony telewizyjnej. Format kiedyś niezwykle popularny, dziś głównie wiąże się z nostalgią i parodią.", "HEAVENLY DEALS 24H is inspired by the Mango teleshopping show as an example of a fallen television icon. Once extremely popular, the format is now mainly associated with nostalgia and parody."],
        ["YOUTUBE TV inspirowane próbami przeniesienia formatu filmików z YouTube na antenę telewizji. JESUS' MERCH jest przykładem kolejnej upadłej ikony - youtuberów i influencerów, w których świecie trendy bardzo szybko przemijają, a wydawany przez nich merch w mgnieniu oka staje się niemodny i cringe'owy.", "YOUTUBE TV takes inspiration from attempts to bring YouTube video formats to television. JESUS' MERCH is another example of a fallen icon: YouTubers and influencers, whose trends fade quickly and whose merchandise can become unfashionable and cringe-worthy in an instant."],
        ["KRYZYS IKONY KOBIECOŚCI na podstawie nostalgicznej gry moviestarplanet.pl oraz piosenek popowych z wczesnych lat 2000.", "A CRISIS OF THE FEMININE ICON, inspired by the nostalgic game MovieStarPlanet and pop songs from the early 2000s."],
        ["KRYZYS IKONY MĘSKOŚCI na podstawie nostalgicznej gry Grand Theft Auto V oraz filmów określanych nurtem \"literally me\".", "A CRISIS OF THE MASCULINE ICON, inspired by the nostalgic game Grand Theft Auto V and films associated with the “literally me” genre."],
        ["Nie pozostało nam nic tylko śmiać się lub płakać!", "All we can do is laugh or cry!"],
        ["To taki mechanizm obronny — wiem, bo studiuję psychologię ☝️🤓", "It's a coping mechanism—I know, I'm studying psychology ☝️🤓"],
        ["Od każdego według jego zdolności, każdemu według jego potrzeb!", "From each according to their ability, to each according to their needs!"],
        ["Jeśli Szanowny Odbiorca czytał może Junga czy tych dwóch typów od „Anty-Edypa”, to może odczytać inteligentne teorie filozoficzne i wielkie idee zawarte w projekcie, a jak nie, to przynajmniej się pośmieje:).", "If the esteemed viewer has read Jung or those two writers of “Anti-Oedipus,” they may recognize the project's philosophical theories and big ideas; if not, they can at least have a laugh :)."],
        ["WIDEO: ", "VIDEO: "],
        ["FILMWEB: ", "FILMWEB: "],
        ["Twoja przeglądarka nie obsługuje wideo.", "Your browser does not support video."],
        ["PS. Niniejszym zarządzam powstanie ruchu „zmartwychwstańmy telewizję pls”.", "P.S. I hereby call for a “let's resurrect television pls” movement."],
        ["Moją aspiracją życiową jest doktoryzować się z wiedzy o popkulturze.", "My life goal is to earn a PhD in pop culture."],
        ["Wykład 1. Paris Hilton na otwarciu galerii Silesia w Gliwicach.", "Lecture 1: Paris Hilton at the opening of Silesia City Center in Gliwice."],
        ["Chcę pisać teksty jak Bob Dylan.", "I want to write lyrics like Bob Dylan."],
        ["Na tym kanale podejmujemy tylko tematy AKTUALNE oraz WAŻNE społecznie! Profesjonalna krytyka polityczno-ekonomiczna.", "This channel covers only CURRENT and SOCIALLY IMPORTANT topics! Professional political and economic criticism."],
        ["Nie robię sztuki dla pieniędzy — postawa antykapitalistyczna(!). Natomiast chciałabym być bogata, także może Zachęta? Mocak?", "I don't make art for money—an anti-capitalist stance(!). Still, I'd like to be rich, so maybe Zachęta? MOCAK?"],
        ["To fajne medium do opowiadania historii.", "It's a great medium for telling stories."],
        ["Niniejszym zarządzam powstanie ruchu", "I hereby call for the creation of a movement"],
        ["Wesele", "The Wedding"],
        ["Projekt obejmujący cykl prac semestralnych wykonanych w ramach Pracowni Transmediów na Wydziale Intermediów ASP w Krakowie.", "A series of semester projects created in the Transmedia Studio at the Faculty of Intermedia, Academy of Fine Arts in Krakow."],
        ["Wszystkie informacje w filmiku :)", "All the information is in the video :)"]
    ];

    const replacements = [...phraseTranslations].sort((a, b) => b[0].length - a[0].length);

    function translateValue(value) {
        const exact = exactTranslations.get(value.trim());
        if (exact) {
            const start = value.indexOf(value.trim());
            return `${value.slice(0, start)}${exact}${value.slice(start + value.trim().length)}`;
        }

        return replacements.reduce((result, [source, translation]) =>
            result.split(source).join(translation), value);
    }

    function translateElement(root = document) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement.closest("script, style, noscript")) {
                const translated = translateValue(node.nodeValue);
                if (translated !== node.nodeValue) node.nodeValue = translated;
            }
        }

        root.querySelectorAll?.("[aria-label], [alt], [title]").forEach(element => {
            for (const attribute of ["aria-label", "alt", "title"]) {
                if (element.hasAttribute(attribute)) {
                    const value = element.getAttribute(attribute);
                    const translated = translateValue(value);
                    if (translated !== value) element.setAttribute(attribute, translated);
                }
            }
        });
    }

    function localPageUrl(href) {
        const target = new URL(href, window.location.href);
        return target.protocol === window.location.protocol &&
            target.host === window.location.host &&
            (target.pathname.endsWith(".html") || target.pathname === window.location.pathname);
    }

    function preserveLanguage(root = document) {
        root.querySelectorAll?.("a[href]").forEach(anchor => {
            const label = anchor.textContent.trim().toLowerCase();
            if (label === "eng" || label === "wp" || label === "pl") return;
            const target = new URL(anchor.getAttribute("href"), window.location.href);
            if (!localPageUrl(target.href)) return;
            target.searchParams.set("lang", "en");
            anchor.href = target.href;
        });
    }

    const titleSuffix = " - Wiktoria Paszkiewicz";
    if (document.title.endsWith(titleSuffix)) {
        const title = document.title.slice(0, -titleSuffix.length);
        document.title = `${exactTranslations.get(title) || translateValue(title)}${titleSuffix}`;
    } else {
        document.title = translateValue(document.title);
    }
    translateElement();
        const polishHome = [...document.querySelectorAll(".nav a")]
            .find(anchor => anchor.textContent.trim().toLowerCase() === "wp")?.href;
        document.querySelectorAll(".nav a").forEach(anchor => {
            if (anchor.textContent.trim().toLowerCase() === "eng") {
                anchor.textContent = "pl";
                if (polishHome) anchor.href = polishHome;
                anchor.setAttribute("aria-label", "Switch to Polish");
            }
        });
    preserveLanguage();

    new MutationObserver(records => records.forEach(record => {
        record.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
                translateElement(node);
                preserveLanguage(node);
            } else if (node.nodeType === Node.TEXT_NODE) {
                const translated = translateValue(node.nodeValue);
                if (translated !== node.nodeValue) node.nodeValue = translated;
            }
        });
    })).observe(document.body, { childList: true, subtree: true });
})();
