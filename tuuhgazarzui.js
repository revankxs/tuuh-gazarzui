const mongoliaHistory = {
    '-209': {
        title: 'Хүннү гүрэн',
        description: 'Модун шаньюй Хүннү аймгуудыг нэгтгэн хүчирхэг төр улсыг байгуулсан гэж уламжлан үздэг. Хүннүгийн нөлөө Төв Азийн өргөн уудам нутагт хүрч байв.'
    },
    1206: {
        title: 'Их Монгол улс',
        description: 'Онон мөрний эхэнд болсон их хуралдайгаар Тэмүжинг Чингис хаанд өргөмжилж, Монголын аймгуудыг нэгтгэсэн Их Монгол улсыг байгуулжээ.'
    },
    1271: {
        title: 'Монголын эзэнт гүрэн',
        description: 'Хубилай хаан Юань улсыг тунхаглав. Монголын эзэнт гүрний салбар улсууд Евразийн худалдаа, улс төрийн харилцаанд томоохон нөлөө үзүүлж байлаа.'
    },
    1368: {
        title: 'Умард Юань улс',
        description: 'Юань улсын нийслэл Дайду Мин улсын мэдэлд шилжсэн ч Монголын хаадын төр умард нутагтаа үргэлжлэн оршив.'
    },
    1691: {
        title: 'Манж Чин улсын үе',
        description: 'Долоннуурын чуулганаар Халхын ноёд Манж Чин улсад дагаар орохоо илэрхийлжээ. Монгол нутгийн улс төрийн байдал шинэ шатанд орсон үе.'
    },
    1911: {
        title: 'Богд хаант Монгол улс',
        description: '1911 оны 12-р сарын 29-нд Монголчууд тусгаар тогтнолоо сэргээн тунхаглаж, VIII Богд Жавзандамбыг хаанд өргөмжилжээ.'
    },
    1924: {
        title: 'Бүгд Найрамдах Монгол Ард Улс',
        description: '1924 онд анхдугаар Үндсэн хуулийг баталж, Бүгд Найрамдах Монгол Ард Улсыг тунхаглав.'
    },
    1990: {
        title: 'Ардчилсан хувьсгал',
        description: '1990 оны тайван жагсаал, хөдөлгөөнүүд олон намын тогтолцоо, ардчилсан өөрчлөлтөд хүргэсэн.'
    },
    1992: {
        title: 'Монгол Улс',
        description: '1992 оны шинэ Үндсэн хууль батлагдаж, Монгол Улс ардчилсан парламентын засаглалтай улс болов.'
    },
    2026: {
        title: 'Монгол Улс',
        description: 'Өнөөгийн Монгол Улс нь далайд гарцгүй, өргөн уудам газар нутагтай, нүүдлийн соёлын өв болон олон янзын байгальтай улс юм.'
    }
};

const eras = [
    { until: 1199, label: 'ЭРТНИЙ ТҮҮХ БА НҮҮДЭЛЧИН УЛСУУД', subtitle: 'Төв Азийн тал нутагт нүүдэлчдийн төр улсууд хүчирхэгжин мандав.' },
    { until: 1367, label: 'ИХ МОНГОЛ УЛС БА ЭЗЭНТ ГҮРЭН', subtitle: 'Монголын аймгууд нэгдэж, Евразийг холбосон их гүрэн байгуулагдав.' },
    { until: 1690, label: 'МОНГОЛЫН ХААНТ УЛСУУД', subtitle: 'Эзэнт гүрний дараах Монголын төр, ханлигуудын түүх.' },
    { until: 1910, label: 'МАНЖ ЧИН УЛСЫН ҮЕ', subtitle: 'Монгол нутаг Манж Чин улсын эрхшээлд байсан үе.' },
    { until: 1991, label: 'ТУСГААР ТОГТНОЛ БА ШИНЭЧЛЭЛ', subtitle: 'Тусгаар тогтнолоо сэргээн тунхаглаж, нийгмийн шинэ тогтолцоонд шилжив.' },
    { until: 2026, label: 'ӨНӨӨГИЙН МОНГОЛ УЛС', subtitle: 'Ардчилсан Монгол Улс өв соёл, байгаль, хөгжлийн шинэ замаа бүтээж байна.' }
];

const historicalPeriods = [
    {
        from: -209,
        to: 551,
        name: 'Хүннү ба эртний нүүдэлчдийн улсууд',
        territories: [[
            [52, 89], [55, 101], [54, 114], [49, 122], [43, 119], [39, 112],
            [39, 102], [42, 94], [47, 88]
        ]],
        focus: [47, 104],
        zoom: 3,
        paragraphs: [
            'НТӨ 209 оны орчим Модун шаньюй Хүннү аймгуудыг нэгтгэж, Төв Азийн тал нутагт хүчирхэг нүүдэлчин төрийг байгуулсан гэж үздэг. Хүннүгийн улс нь нэг хотын эргэн тойрон дахь суурин улс биш, харин нүүдлийн бэлчээр, холбоотон аймаг, цэргийн төвүүдэд тулгуурласан өргөн уудам холбоо байв.',
            'Хүннүгийн нөлөө өнөөгийн Монголын нутаг төдийгүй Өвөр Монгол, Байгалийн өмнөд хэсэг, Алтайн чиглэлд үе үе тэлж байжээ. Тэд Хань улстай дайн, гэрээ, худалдааны харилцааг ээлжлэн явуулсан бөгөөд Торгоны замын хойд салаа, тал нутгийн худалдаанд чухал үүрэгтэй байсан.',
            'Газрын зурагт харуулсан талбай нь Хүннүгийн тогтсон, яг таг хил биш. Нүүдэлчдийн холбооны эрх мэдэл, бэлчээрийн хяналт улирал болон улс төрийн нөхцөлөөс хамааран өөрчлөгддөг байсан тул энэ дүрсийг түүхэн нөлөөний ерөнхий хүрээ гэж ойлгоорой.'
        ]
    },
    {
        from: 552,
        to: 1199,
        name: 'Түрэг, Уйгур ба тал нутгийн хаант улсууд',
        territories: [[
            [55, 88], [59, 101], [57, 118], [51, 128], [44, 123], [39, 112],
            [38, 101], [42, 91], [49, 85]
        ]],
        focus: [48, 101],
        zoom: 3,
        paragraphs: [
            'VI зуунаас Монголын өндөрлөгт Түрэгийн хаант улс хүчирхэгжиж, Орхоны хөндий болон Алтайгаас Монголын зүүн тал хүртэлх нүүдлийн замыг холбов. Түрэгийн руни бичээс, тахилын цогцолборууд энэ үеийн төр ёс, хэл соёлын тухай өнөөдөр ч үнэ цэнтэй мэдээ өгдөг.',
            'Түрэгийн дараа Уйгурын хаант улс Орхоны хөндийд төвлөрч, худалдаа, бичиг соёл, суурин хотын уламжлалыг хөгжүүлсэн. Уйгурын нийслэл Хар балгасны туурь өнөөгийн Архангай аймгийн нутагт байдаг. Дараагийн зуунуудад Кидан зэрэг улс, аймгийн холбоод тал нутгийн хүчний харьцааг дахин өөрчилжээ.',
            'Энэ хугацаа олон зуун жилийг хамардаг учраас зураг нэг тогтсон улсын хилийг бус, Монголын өндөрлөгт ээлжлэн нөлөөлсөн улсуудын ойролцоо хүрээг харуулна. Он цагийн гулсуурыг хөдөлгөхөд газрын өнгөт хүрээ, тухайн үеийн нэр, тайлбар хамт солигдоно.'
        ]
    },
    {
        from: 1200,
        to: 1206,
        name: 'Монгол аймгуудын нэгдэл',
        territories: [[
            [51, 96], [52, 105], [50, 114], [46, 119], [42, 114],
            [41, 104], [44, 97], [48, 94]
        ]],
        focus: [48.7, 110.2],
        zoom: 4,
        paragraphs: [
            'XII зууны сүүлч, XIII зууны эхээр тал нутагт олон аймаг, холбоо хоорондоо өрсөлдөж байлаа. Тэмүжин холбоотон байгуулж, өрсөлдөгч хүчнүүдийг ялснаар Монголын зүүн болон төв нутгийн аймгуудыг нэгтгэх үйл явц өрнөв.',
            '1206 оны их хуралдай Онон мөрний эх орчимд болж, Тэмүжинг Чингис хаанд өргөмжилсөн гэж Монголын нууц товчоо болон бусад сурвалжид өгүүлдэг. Энэ үйл явдал Их Монгол улсыг байгуулж, нэгдсэн төр, цэргийн зохион байгуулалтыг бий болгосон чухал эргэлт байв.',
            'Энэ үеийн дүрс нь Монголын өндөрлөг дэх төрийн голомт, холбоонд орсон аймгуудын баримжаа хүрээг харуулна. Хожим байгуулагдсан эзэнт гүрний уудам нутгийг 1206 онд байсан мэтээр энд дүрслээгүй.'
        ]
    },
    {
        from: 1207,
        to: 1227,
        name: 'Их Монгол улсын эхний тэлэлт',
        territories: [[
            [56, 90], [58, 103], [56, 119], [51, 128], [44, 124], [38, 119],
            [35, 111], [36, 102], [40, 94], [46, 88], [51, 87]
        ]],
        focus: [45, 107],
        zoom: 3,
        paragraphs: [
            'Нэгдсэн төр байгуулагдсаны дараа Монголын цэрэг умард Хятад, Тангудын улс, Төв Азийн хүчнүүдтэй дараалан тулалдаж эхэлжээ. Чингис хааны аян дайн зөвхөн газар эзлэх зорилготой байсангүй; худалдааны замын аюулгүй байдал, элчийн халдашгүй байдал, эрх мэдлийн өрсөлдөөн ч мөргөлдөөний шалтгаан байв.',
            '1219 оноос Хорезмын эсрэг явуулсан аян дайны дараа Монголын эрх мэдэл Төв Ази, Ираны зүүн хэсэг хүртэл хүрсэн. 1227 онд Чингис хаан нас барах үед эзэнт гүрэн өнөөгийн Монголын хилээс үлэмж том болсон ч дараа үеийнх шигээ бүх Евразийг хамраагүй байлаа.',
            'Өнгөт талбай нь гол аян дайнуудын дараах нөлөөний ерөнхий хүрээ юм. Тулааны шугам, дагаар орсон хот, шууд захиргаанд байсан нутаг адил биш учир уг дүрсийг орчин үеийн улсын хилтэй адил нарийвчлалтай гэж үзэхгүй.'
        ]
    },
    {
        from: 1228,
        to: 1258,
        name: 'Монголын эзэнт гүрний тэлэлтийн оргил үе',
        territories: [[
            [60, 42], [62, 70], [60, 98], [57, 122], [52, 135], [45, 132],
            [36, 126], [27, 119], [23, 108], [28, 98], [31, 84], [29, 70],
            [34, 57], [40, 46], [49, 39], [56, 38]
        ]],
        focus: [46, 87],
        zoom: 2,
        paragraphs: [
            'Чингис хааны дараа Өгэдэй хаан болон залгамжлагчид эзэнт гүрнийг зохион байгуулж, аян дайныг үргэлжлүүлэв. Өгэдэйн үед Хархорум хотыг эзэн гүрний төв болгон хөгжүүлж, 1235 оноос ордон, хэрмийг нь өргөжүүлсэн байна. Хот олон орны элч, худалдаачин, урчуудын уулзах газар болжээ.',
            'XIII зууны дунд үед Монголын захиргаа, хараат улсууд Зүүн Европын тал нутаг, Оросын ванлигууд, Төв Ази, Перс болон Хятадын ихээхэн хэсгийг хамарч байв. Эзэнт гүрний нутагт өртөөний сүлжээ, элчийн зам, худалдааны урсгал бий болсон ч бүс бүр өөрийн захирагч, хууль, татварын нөхцөлтэй байлаа.',
            'Энэ зураг нь XIII зууны дунд үеийн эзэнт гүрний хамгийн өргөн хүрээг бүдүүвчээр үзүүлж байна. Байлдан дагуулсан нутаг бүрийг ижил түвшинд захирч байгаагүй бөгөөд хил нь аян дайн, холбоо, бослогоос шалтгаалан өөрчлөгддөг байв.'
        ]
    },
    {
        from: 1259,
        to: 1367,
        name: 'Юань улс ба Монголын дөрвөн ханлиг',
        territories: [
            [
                [60, 88], [59, 113], [54, 134], [47, 135], [39, 128],
                [34, 119], [37, 108], [42, 99], [50, 91]
            ],
            [
                [58, 28], [59, 49], [55, 66], [50, 72], [46, 63],
                [45, 45], [50, 31]
            ],
            [
                [47, 48], [48, 70], [42, 83], [35, 79], [32, 66],
                [36, 53], [42, 46]
            ],
            [
                [42, 42], [39, 55], [33, 62], [25, 60], [24, 49],
                [29, 42], [36, 39]
            ]
        ],
        focus: [44, 91],
        zoom: 2,
        paragraphs: [
            '1259 онд Мөнх хаан нас барсны дараа хаан ширээний төлөөх тэмцэл гарч, эзэнт гүрний нэгдсэн удирдлага суларсан. Хубилай хаан Юань улсыг байгуулж Хятадад төвлөрсөн бол бусад нутагт Алтан орд, Цагадайн улс, Ил хаант улс зэрэг салбар улсууд бие даан хөгжих болов.',
            'Юань улс 1271 оноос нэрээ албан ёсоор хэрэглэж, 1279 онд Өмнөд Сүн улсыг эзэлснээр бүх Хятадыг захирсан Монгол угсааны төр болов. Алтан орд Зүүн Европ, Оросын тал нутагт; Цагадайн улс Төв Азид; Ил хаант улс Иран, ойр орчимд төвлөрчээ.',
            'Газрын зурагт эдгээр дөрвөн бүсийг салангид дүрсээр үзүүлсэн нь эзэнт гүрэн нэг төвөөс бүх нутгийг ижил байдлаар захирахаа больсныг илтгэнэ. Дүрсүүд нь ханлигуудын ойролцоо хүрээ бөгөөд улс төрийн хилүүд тухайн зууны турш олон удаа шилжиж байв.'
        ]
    },
    {
        from: 1368,
        to: 1690,
        name: 'Умард Юань ба Монголын ханлигууд',
        territories: [[
            [54, 88], [55, 102], [53, 117], [49, 124], [43, 122],
            [39, 115], [39, 104], [43, 96], [48, 90]
        ]],
        focus: [47.5, 105],
        zoom: 4,
        paragraphs: [
            '1368 онд Мин улсын цэрэг Дайдуг эзэлсний дараа Юань улсын хаад умард зүгт ухарч, Монголын нутагт Умард Юань хэмээн нэрлэгддэг төрөө үргэлжлүүлэв. Монголын улс төрийн төвүүд, хаадын эрх мэдэл, аймаг хоорондын холбоо дараагийн зуунуудад тогтмол өөрчлөгдөж байлаа.',
            'Ойрад, Халх болон бусад аймаг, ханлигуудын харилцаа нь тал нутгийн улс төрийг тодорхойлж байсан. Зарим үед хаад нэгдэж, зарим үед дотоодын тэмцэл, хөрш Мин улстай хийсэн дайн, худалдаа хүчний харьцааг өөрчилжээ.',
            'Энэ үеийн өнгөт хэсэг нь Монголын улс төрийн голомт болсон өндөрлөгийг ерөнхийлөн харуулна. Энэ нь тухайн бүх үед ижил байсан нэг улсын хил биш: аймаг, ханлигийн хүрээ, нөлөө нь өөр өөр цаг үед тэлж агшиж байв.'
        ]
    },
    {
        from: 1691,
        to: 1910,
        name: 'Манж Чин улсын үе',
        territories: [[
            [53, 87], [54, 102], [51, 118], [47, 123], [42, 119],
            [39, 110], [39, 101], [43, 93], [48, 88]
        ]],
        focus: [42.4, 116.5],
        zoom: 4,
        paragraphs: [
            '1691 оны Долоннуурын чуулганаар Халхын ноёд Манж Чин улсын эрхшээлийг хүлээн зөвшөөрөв. Өмнөд Монголын олон хошуу үүнээс өмнө Чин улстай харилцаа тогтоосон байсан тул Монгол нутаг нэгэн өдөр бүхэлдээ нэг ижил замаар орсон гэж ойлгож болохгүй.',
            'Чин улсын үед Халх, Өвөр Монгол болон бусад монгол нутагт хошуу, чуулганы зохион байгуулалт үйлчилж байв. Хил хязгаар, нүүдлийн зам, худалдааны гарцад шинэ журам тогтоосон ч нутгийн ноёд, малчдын өдөр тутмын амьдрал, бэлчээрийн хэрэглээ үргэлжилсэн.',
            'Энэ давхарга нь Монголын өндөрлөгийг хамарсан Чин улсын үеийн захиргааны ерөнхий бүсийг харуулна. Чин улсын бүх эзэнт гүрнийг дүрслээгүй бөгөөд өнөөгийн Монгол Улсын хилтэй адил гэж ойлгох ёсгүй. Долоннуурын тэмдэглэгээ нь тухайн үеийн улс төрийн өөрчлөлтийг заана.'
        ]
    },
    {
        from: 1911,
        to: 1923,
        name: 'Богд хаант Монгол улс',
        territories: [[
            [53, 87], [54, 102], [51, 118], [47, 123], [42, 119],
            [39, 110], [39, 101], [43, 93], [48, 88]
        ]],
        focus: [47.9, 106.9],
        zoom: 4,
        paragraphs: [
            '1911 оны хувьсгалын үеэр Манж Чин улс задран унаж байхад Монголчууд тусгаар тогтнолоо сэргээн тунхаглав. 12-р сарын 29-нд VIII Богд Жавзандамбыг хаанд өргөмжилж, Богд хаант Монгол улсыг байгуулсан нь олон зууны дараах тусгаар төрийн чухал үйл явдал байлаа.',
            'Нийслэл Хүрээ шинэ улсын улс төр, шашны төв байв. Гадаад улсуудтай харилцаа тогтоох, хилээ баталгаажуулах оролдлого хийсэн ч Монголын нутаг дэвсгэрийн асуудал Орос, Хятад болон бусад хүчний хэлэлцээр, зөрчилтэй нягт холбоотой байлаа.',
            'Газрын зурагт Монголын өндөрлөгийн төв хэсгийг ерөнхийлөн тодруулсан. Богд хаант улсын нэхэмжилсэн нутаг, бодит захиргаанд байсан газар, өнөөгийн улсын хил гурвын хооронд ялгаа байдгийг энэ схемийн хялбаршуулсан дүрслэл орлож чадахгүй.'
        ]
    },
    {
        from: 1924,
        to: 1989,
        name: 'Бүгд Найрамдах Монгол Ард Улс',
        territories: [[
            [52, 87], [52, 96], [51, 108], [49, 117], [46, 119], [42, 116],
            [41, 108], [42, 98], [45, 91], [49, 87]
        ]],
        focus: [46.8, 103.8],
        zoom: 4,
        paragraphs: [s
            '1924 онд анхдугаар Үндсэн хуулийг баталж, Бүгд Найрамдах Монгол Ард Улсыг тунхаглан, нийслэлийг Улаанбаатар хэмээн нэрлэжээ. Шинэ төрийн байгуулал, боловсрол, эрүүл мэндийн тогтолцоо улс даяар бий болж, нүүдлийн амьдралтай зэрэгцэн хот суурин нэмэгдэв.',
            'XX зууны дунд үед Монгол Улс Зөвлөлт Холбоот Улстай ойр харилцаатай байж, үйлдвэр, төмөр зам, сургууль, эмнэлэг хөгжүүлсэн. Мал аж ахуй эдийн засаг, соёлын гол хэсэг хэвээр үлдсэн ч хамтралжуулалт, хотжилт хүмүүсийн амьдралд томоохон өөрчлөлт авчирсан.',
            'Энэ үеийн дүрс нь өнөөгийн Монгол Улсын олон улсын хилтэй ойролцоо. Түүхэн газрын зурагт ашигласан хилийн эх сурвалж, хэмжилт бүрэн ижил биш тул эндхүү шугамыг нарийн кадастрын хил бус, харьцуулалтын зориулалттай бүдүүвч гэж үзнэ.'
        ]
    },
    {
        from: 1990,
        to: 2026,
        name: 'Ардчилсан Монгол Улс',
        territories: [[
            [52, 87], [52, 96], [51, 108], [49, 117], [46, 119], [42, 116],
            [41, 108], [42, 98], [45, 91], [49, 87]
        ]],
        focus: [46.8, 103.8],
        zoom: 4,
        paragraphs: [
            '1990 оны тайван ардчилсан хөдөлгөөн нэг намын тогтолцоог өөрчилж, олон намын сонгууль болон улс төрийн шинэчлэлийг эхлүүлэв. Энэ өөрчлөлт Монголын орчин үеийн түүхэнд иргэдийн оролцоо, үзэл бодлоо илэрхийлэх эрхийг тэлсэн чухал үе юм.',
            '1992 онд шинэ Үндсэн хууль батлагдаж, Монгол Улс парламентын засаглалтай ардчилсан улс болов. Зах зээлийн эдийн засагт шилжих явцад хотжилт, уул уурхай, дэд бүтэц, боловсрол эрчимтэй өөрчлөгдөж, Улаанбаатарын хүн ам болон улсын эдийн засагт эзлэх байр суурь өссөн.',
            'Одоогийн газрын зураг дээрх ногоон хүрээ нь Монгол Улсын өнөөгийн нутаг дэвсгэрийг баримжаагаар үзүүлнэ. Бусад түүхэн онуудад хүрээ тэлж агших нь өөр өөр үеийн төр, эзэнт гүрний ерөнхий нөлөөний хүрээг харьцуулах зорилготой бөгөөд дайны жилүүдийн хяналт нэгэн жигд байсан гэсэн үг биш.'
        ]
    }
];

const places = [
    {
        name: 'Хархорум',
        coordinates: [47.2, 102.8],
        records: [
            { year: 1235, title: 'Хархорум хот', description: 'Өгэдэй хааны үед Хархорумыг байгуулж, эзэнт гүрний улс төр, гар урлал, худалдааны чухал төв болгожээ. 1235 оноос хотын хэрэм, ордныг өргөжүүлсэн байна. Олон орны элч, худалдаачид ирдэг байсан нь тухайн үеийн Евразийн харилцааг харуулдаг.' },
            { year: 2026, title: 'Хархорумын туурь', description: 'Орхоны хөндий дэх Хархорумын туурь Монголын эзэнт гүрний нийслэл байсан түүхийг өгүүлдэг. Эрдэнэ Зуу хийд, археологийн дурсгалууд хотын орчимд хадгалагдан үлджээ. Өнөөдрийн Хархорин сумын нутагт энэ түүхэн өвийг үзэж болно.' }
        ]
    },
    {
        name: 'Орхоны хөндий',
        labelDirection: 'left',
        coordinates: [47.4, 102.7],
        records: [
            { year: 700, title: 'Орхоны хөндийн бичээс', description: 'Орхоны хөндийд эртний Түрэгийн руни бичээс, тахилын цогцолбор, хөшөө дурсгал хадгалагдан үлджээ. Голын сав нь ус, бэлчээр сайтай учир нүүдэлчдийн төр улсуудын төв болж байв. Эдгээр бичээсүүд тухайн үеийн улс төр, хэл соёлын тухай чухал мэдээ өгдөг.' },
            { year: 2026, title: 'Орхоны хөндийн соёлын дурсгалт газар', description: 'Голын хөндий, эртний дурсгал, Хархорум хотын туурь бүхий энэ газар нүүдлийн соёл иргэншлийн урт түүхийг харуулдаг. Түрэгийн үеийн хөшөө, Хархорумын үлдэгдэл, Эрдэнэ Зуу хийд нэгэн бүсэд оршдог. Энэ дурсгалт газар ЮНЕСКО-гийн Дэлхийн өвд бүртгэгдсэн.' }
        ]
    },
    {
        name: 'Бурхан Халдун',
        coordinates: [48.8, 108.7],
        records: [
            { year: 1206, title: 'Бурхан Халдун хайрхан', description: 'Хэнтийн нурууны Бурхан Халдун хайрхан Чингис хааны намтар, монголчуудын уул ус тахих уламжлалтай холбогддог. Нууц товчоонд энэ уулыг Чингис хаан амь аврагдсаныхаа дараа тахин шүтсэн тухай өгүүлдэг. Энэ газар нь Монголын түүх, байгаль, оюун санааны өвийг холбодог.' },
            { year: 2026, title: 'Бурхан Халдун уул', description: 'Хэнтийн нуруунд орших тахилгат уул бөгөөд ой тайга, гол горхи бүхий өвөрмөц экосистемтэй. Байгаль, соёлын өвийг нь ЮНЕСКО-гийн Дэлхийн өвийн жагсаалтад бүртгэсэн. Хамгаалалттай бүсэд нэвтрэх журам үйлчилдэг.' }
        ]
    },
    {
        name: 'Улаанбаатар',
        coordinates: [47.92, 106.92],
        records: [
            { year: 1639, title: 'Өргөө суурин', description: 'Улаанбаатар хотын түүх 1639 онд байгуулагдсан Өргөөтэй холбогдоно. Суурин нь шашин, худалдааны төв болон хөгжиж, цаг үеийн эрхээр хэд хэдэн удаа нүүдэллэсэн. 1911 онд тусгаар тогтнолоо сэргээхэд нийслэл Хүрээ хэмээн нэрлэгдэж байв.' },
            { year: 1924, title: 'Улаанбаатар хот', description: '1924 онд нийслэлийг Улаанбаатар хэмээн нэрлэжээ. Өнөөдөр тус хот Монгол Улсын улс төр, соёл, эдийн засгийн төв бөгөөд хүн амын ихэнх нь энд амьдардаг. Туул голын хөндийд, Богд хан уулын бэлд байрладаг.' }
        ]
    },
    {
        name: 'Хөвсгөл нуур',
        coordinates: [51.0, 100.8],
        records: [
            { year: 2026, title: 'Хөвсгөл нуур', description: 'Монгол орны хойд хэсэгт, Хөвсгөл аймгийн уул тайгын бүсэд орших гүн цэнгэг уст нуур. Нуурын усны ихэнх хэсэг нь цэвэр бөгөөд Байгаль нууртай газар доорх усаар холбогддог гэж үздэг. Эргэн тойрны тайга, уулс нь олон төрлийн амьтан, ургамлын амьдрах орчин болдог.' }
        ]
    },
    {
        name: 'Говь',
        coordinates: [43.5, 103.5],
        records: [
            { year: 2026, title: 'Говийн бүс', description: 'Монголын өмнөд хэсгийг хамарсан хуурай хээр, цөлөрхөг нутаг нь элс, хадат уул, баянбүрд зэрэг олон янзын тогтоцтой. Тэмээ маллагаа, тэсвэртэй ургамал амьтан, үлэг гүрвэлийн олдвороороо алдартай. Говийн уудам нутагт хур тунадас бага ордог ч улирлаар эрс өөрчлөгдөнө.' }
        ]
    },
    {
        name: 'Алтай Таван Богд',
        coordinates: [49.1, 88.4],
        records: [
            { year: 2026, title: 'Монгол Алтай', description: 'Монгол орны баруун хязгаарт орших өндөр уулсын бүс бөгөөд Таван Богд оргилуудын мөсөн гол, цаст нуруудаараа онцлог. Хадны зураг, эртний булш дурсгал, бүргэдээр ан хийх уламжлал зэрэг байгаль, соёлын өв энд бий. Монгол, казах болон тува иргэдийн амьдралын өв уламжлал уулын энэ бүстэй нягт холбоотой.' }
        ]
    }
];

const mongoliaPlace = {
    name: 'Монгол Улс',
    records: Object.entries(mongoliaHistory).map(([year, record]) => ({
        year: Number(year),
        ...record
    }))
};

const mapElement = document.getElementById('map');
const slider = document.getElementById('yearSlider');
const yearOutput = document.getElementById('yearOutput');
const countryTitle = document.getElementById('countryTitle');
const countryDescription = document.getElementById('countryDescription');
const countryRecord = document.getElementById('countryRecord');
const closePanelButton = document.getElementById('closePanel');
const selectedYearDetail = document.getElementById('selectedYearDetail');
const recordYear = document.getElementById('recordYear');
const panelHints = document.getElementById('panelHints');
const panelDivider = document.querySelector('.panel-divider');
const mapStatus = document.createElement('p');
let selectedPlace = null;
let countriesLayer = null;
let historicalLayer = null;
let placesLayer = null;
let map = null;
let renderedPeriod = null;

mapStatus.className = 'map-status';
mapStatus.setAttribute('role', 'status');
mapStatus.hidden = true;
mapElement.append(mapStatus);

function formatYear(year) {
    return year < 0 ? `${Math.abs(year)} он МЭӨ` : `${year} он`;
}

function getEra(year) {
    return eras.find(era => year <= era.until) || eras[eras.length - 1];
}

function getClosestRecord(records, year) {
    return records.reduce((closest, candidate) =>
        Math.abs(candidate.year - year) < Math.abs(closest.year - year)
            ? candidate
            : closest
    );
}

function renderParagraphs(paragraphs) {
    countryDescription.replaceChildren(...paragraphs.map(text => {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        return paragraph;
    }));
}

function showHistoricalPeriod(period, year) {
    countryTitle.textContent = period.name;
    renderParagraphs(period.paragraphs);
    selectedYearDetail.textContent = formatYear(year);
    recordYear.textContent = `${formatYear(period.from)} – ${formatYear(period.to)}`;
    countryRecord.hidden = false;
    closePanelButton.hidden = true;
    panelHints.hidden = true;
    panelDivider.hidden = true;
}

function updateYear() {
    const year = Number(slider.value);
    const era = getEra(year);
    const period = historicalPeriods.find(item => year >= item.from && year <= item.to);

    document.getElementById('mapHeading').textContent = `Монгол орон · ${formatYear(year)}`;
    document.getElementById('mapSubtitle').textContent = era.subtitle;
    document.getElementById('eraLabel').textContent = era.label;
    yearOutput.textContent = formatYear(year);
    document.getElementById('mapEraBadge').textContent = `${formatYear(year).toLocaleUpperCase('mn-MN')} · ${period.name}`;
    document.getElementById('mapLegendNote').textContent = `${period.name} үеийн нутгийн ерөнхий хүрээ`;
    document.getElementById('mapLegendLabel').textContent = period.name;

    if (period && historicalLayer && renderedPeriod !== period) {
        historicalLayer.clearLayers();
        period.territories.forEach(coordinates => {
            L.polygon(coordinates, {
                color: '#9b7443',
                weight: 1.5,
                opacity: 0.9,
                dashArray: '5 4',
                fillColor: '#d3b77f',
                fillOpacity: 0.2,
                interactive: true
            })
                .bindTooltip(period.name, { sticky: true, className: 'place-label' })
                .on('click', () => showPlace({
                    title: period.name,
                    paragraphs: period.paragraphs,
                    from: period.from,
                    to: period.to
                }))
                .addTo(historicalLayer);
        });

        L.circleMarker(period.focus, {
            radius: 8,
            color: '#fcfbf7',
            weight: 2,
            fillColor: '#9b6036',
            fillOpacity: 1
        })
            .bindTooltip(period.name, {
                permanent: true,
                direction: 'top',
                offset: [0, -7],
                className: 'place-label'
            })
            .on('click', () => showPlace({
                title: period.name,
                paragraphs: period.paragraphs,
                from: period.from,
                to: period.to
            }))
            .addTo(historicalLayer);

        renderedPeriod = period;
        map?.fitBounds(historicalLayer.getBounds(), {
            padding: [28, 28],
            maxZoom: period.zoom,
            animate: false
        });
    }

    selectedPlace = null;
    showHistoricalPeriod(period, year);
}

function showPlace(place) {
    selectedPlace = place;
    const record = place.records
        ? getClosestRecord(place.records, Number(slider.value))
        : null;

    countryTitle.textContent = record?.title || place.title;
    renderParagraphs(record?.paragraphs || place.paragraphs || [record?.description || place.description]);
    selectedYearDetail.textContent = formatYear(Number(slider.value));
    recordYear.textContent = record
        ? formatYear(record.year)
        : `${formatYear(place.from)} – ${formatYear(place.to)}`;
    countryRecord.hidden = false;
    closePanelButton.hidden = false;
    panelHints.hidden = true;
    panelDivider.hidden = true;
}

function clearSelection() {
    selectedPlace = null;
    updateYear();
}

slider.addEventListener('input', () => {
    selectedPlace = null;
    updateYear();
});
closePanelButton.addEventListener('click', clearSelection);

document.getElementById('back').addEventListener('click', () => {
    slider.value = Math.max(Number(slider.min), Number(slider.value) - 100);
    updateYear();
});

document.getElementById('forward').addEventListener('click', () => {
    slider.value = Math.min(Number(slider.max), Number(slider.value) + 100);
    updateYear();
});

document.querySelectorAll('.story-card').forEach(card => {
    card.addEventListener('click', () => {
        slider.value = card.dataset.year;
        updateYear();
        const storyPlace = historicalPeriods.find(place =>
            Number(card.dataset.year) >= place.from && Number(card.dataset.year) <= place.to
        );
        if (storyPlace) {
            showPlace({
                title: storyPlace.name,
                paragraphs: storyPlace.paragraphs,
                from: storyPlace.from,
                to: storyPlace.to
            });
            map?.flyTo(storyPlace.focus, storyPlace.zoom, { duration: 0.6 });
        }
        document.getElementById('explore').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

updateYear();

if (typeof L === 'undefined') {
    mapStatus.textContent = 'Газрын зургийг ачаалахад интернэт холболт шаардлагатай.';
    mapStatus.hidden = false;
} else {
    map = L.map(mapElement, { scrollWheelZoom: false, zoomControl: false }).setView([46.8, 103.8], 4);

    L.control.zoom({
        zoomInTitle: 'Томруулах',
        zoomOutTitle: 'Жижигрүүлэх'
    }).addTo(map);

    placesLayer = L.featureGroup().addTo(map);
    historicalLayer = L.featureGroup().addTo(map);

    places.forEach(place => {
        L.circleMarker(place.coordinates, {
            radius: 5,
            color: '#fcfbf7',
            weight: 2,
            fillColor: '#54735b',
            fillOpacity: 0.95
        })
            .bindTooltip(place.name, {
            permanent: false,
                direction: place.labelDirection || 'top',
                offset: place.labelDirection === 'left' ? [-8, 0] : [0, -6],
                className: 'place-label'
            })
            .on('click', () => showPlace(place))
            .addTo(placesLayer);
    });

    updateYear();

    fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Монгол орны хил хязгаарыг ачаалж чадсангүй (${response.status}).`);
            }
            return response.json();
        })
        .then(data => {
            countriesLayer = L.geoJSON(data, {
                style: feature => {
                    const country = feature.properties.ADMIN || feature.properties.name;
                    const isMongolia = country === 'Mongolia';
                    return {
                        color: isMongolia ? '#49684f' : '#d6d3c8',
                        weight: isMongolia ? 2 : 0.8,
                        fillColor: isMongolia ? '#dce7d7' : '#f7f4eb',
                        fillOpacity: 1
                    };
                },
                onEachFeature: (feature, layer) => {
                    const country = feature.properties.ADMIN || feature.properties.name;
                    if (country === 'Mongolia') {
                        layer.bindTooltip('Монгол Улс', { sticky: true });
                        layer.on('click', () => showPlace(mongoliaPlace));
                    }
                }
            }).addTo(map);

            const countryLabels = [
                { name: 'ОРОС', coordinates: [52, 97] },
                { name: 'ХЯТАД', coordinates: [39, 105] },
                { name: 'БНСУ', coordinates: [36, 127.5] }
            ];

            countryLabels.forEach(country => {
                L.marker(country.coordinates, {
                    interactive: false,
                    keyboard: false,
                    icon: L.divIcon({
                        className: 'map-country-name-icon',
                        html: `<span>${country.name}</span>`
                    })
                }).addTo(map);
            });

            countriesLayer.bringToBack();
            historicalLayer.bringToFront();
            placesLayer.bringToFront();
        })
        .catch(error => {
            mapStatus.textContent = `${error.message} Тэмдэглэгээнүүд болон он цагийн шугамыг үргэлжлүүлэн ашиглаж болно.`;
            mapStatus.hidden = false;
        });
}
