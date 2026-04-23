
const items = [
    // {
    //     name:"",
    //     type:[""],
    //     icon:"",
    //     image:"",
    //     rate:0,
    //     lowestCart:000,
    //     discount:"",
    //     deliveryType:"",
    //     deliveryIcon:"helmet-un",
    //     deliveryPrice:0,
    //     timeOpen:"",
    //     timeClose:"",
    //     payment:"",
    //     address:"",
    //     catTittle:"",
    //     categories:[""],
    //     comments:[{
    //         cId:"",         
    //         userName:"",
    //         CDate:"۱۰ آذر ۱۴۰۲",
    //         cRate:"",
    //         comment:"",
    //         deliveryItem:[""],
    //         delivered:[""],
    //         whoAnswer:"",
    //         answer:""
    //     }],
    //     gift:"",
    //     giftD:"",
    //     products:[
    //         {
    //             pId:""
    //             productName:"",
    //             productDetail:"",
    //             productPic:[""],
    //             productDiscount:"",
    //             product:[{
    //                 productPrice:000,
    //                 productSize:"",
    //             }
    //             ],
    //             productCat:[""],
    //             productRate:0,
    //         }
    //     ]

    // },
    {
        id:1, 
        name:"کافه سلین",
        type:["کافه"],
        icon:"cafeIcon.jpg",
        image:"10.jpg",
        rate:"جدید",
        lowestCart:70000,
        discount:"15",
        deliveryType:"پیک فروشنده",
        deliveryIcon:"person-running",
        deliveryPrice:"رایگان",
        timeOpen:"08:30",
        timeClose:"24:00",
        payment:["آنلاین"],
        address:"خیابان قارن، نبش قارن ۶، طبقه اول، کافه سلین",
        catTittle:"چای و دمنوش,میلک شیک,کافه",
        itemCats:["پیتزا","پاستا","غذا","نوشیدنی گرم","نوشیدنی سرد","کیک و دسر","قهوه","میلک شیک"],
        categories:["کوپن‌ها","تخفیف‌دارها","پیتزا ایتالیایی",
        "پاستا","موکتل","میلک شیک","گلاسه","قهوه سرد","نوشیدنی گرم","قهوه","کیک","چای و دمنوش"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"ارسال رایگان مخصوص سفارش اول و ۳ پیشنهاد دیگر",
        products:[
            {
                pId:"1p1",
                productName:"پیتزا سیر و استیک ایتالیایی",
                productDetail:"خمیر پیتزا ایتالیایی، سیر، استیک گوساله طعم دار شده، پنیر پیتزا، قارچ، فلفل دلمه ای، گوجه فرنگی",
                productPic:["10sir.jpeg"],
                productDiscount:"15",
                product:[{
                    pSId:"1p1s1",
                    productPrice:350000,
                    productSize:"خانوادده (۳۳ سانتی متر)",
                }
                ],
                productCat:["پیتزا ایتالیایی"],
                productRate:"جدید",
            },
            {
                pId:"1p2",
                productName:"پاستا پنه چیکن آلفردو",
                productDetail:"۲۰۰ گرم پنه، ۱۵۰ گرم تکه های مرغ، سس آلفردو، پنیر پارمسان، کره",
                productPic:["10pene.jpeg"],
                productDiscount:"15",
                product:[{
                    pSId:"1p2s1",
                    productPrice:160000,
                    productSize:"",
                }
                ],
                productCat:["پاستا"],
                productRate:"جدید",
            },
            {
                pId:"1p3",
                productName:"موهیتو",
                productDetail:"۴۰۰ میلی لیتر، سودا، نعنا، لیمو ترش، یخ کراش",
                productPic:["10mohito.jpg"],
                productDiscount: "",
                product:[{
                    pSId:"1p3s1",
                    productPrice:65000,
                    productSize:"",
                }
                ],
                productCat:["موکتل"],
                productRate:"جدید",
            },
            {
                pId:"1p4",
                productName:"شیک اوریو",
                productDetail:"۴۰۰ میلی لیتر، میکس شیر و بستنی وانیلی، بیسکویت اوریو پودر شده",
                productPic:["10orio.jpg"],
                productDiscount: "15",
                product:[{
                    pSId:"1p4s1",
                    productPrice:120000,
                    productSize:"",
                }
                ],
                productCat:["میلک شیک"],
                productRate:"جدید",
            },
            {
                pId:"1p5",
                productName:"آیس موکا",
                productDetail:"۳۵۰ میلی لیتر، ۲ شات اسپرسو ۵۰% روبوستا، ۵۰% عربیکا، پودر شکلات، شیر، خامه زده شده، یخ",
                productPic:["10moka.jpg"],
                productDiscount: "15",
                product:[{
                    pSId:"1p5s1",
                    productPrice:75000,
                    productSize:"",
                }
                ],
                productCat:["قهوه سرد"],
                productRate:"جدید",
            }
        ]

    },
    {
        id:2, 
        name:"کبابی خوان بیک",
        type:["رستوران"],
        icon:"kebabIcon.jpg",
        image:"44.jpg",
        rate:4.2,
        lowestCart:120000,
        discount:"15",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"13200",
        timeOpen:"08:00",
        timeClose:"23:00",
        payment:["آنلاین"],
        address:"خیابان معلم، دور میدان معلم، کبابی خوان بیک",
        catTittle:"ایرانی",
        itemCats:["مرغ","پلوی ایرانی","سنتی","کباب","ایرانی","جوجه کباب","کباب گوشت"],
        categories:["پر‌طرفدارها","کباب","سالاد و پیش غذا","نوشیدنی"],
        comments:[{
            cId:"1",
            userName:"محسن",
            CDate:"۱۰ آذر ۱۴۰۲",
            cRate:5,
            comment:"کبابش عالی بود",
            deliveryItem:["کته زعفرانی","خوراک کباب کوبیده"],
            delivered:["کته زعفرانی","خوراک کباب کوبیده یک سیخ"],
            whoAnswer:"مدیر رستوران",
            answer:"نوش جانتون"
        }],
        gift:"none",
        giftD:"",
        products:[
            {
                pId:"2p1",
                productName:"خوراک جوجه کباب سینه مرغ زعفرانی",
                productDetail:"جوجه کباب سینه مرغ بدون استخوان ۲۰۰ گرمی، دورچین: ترشی کلم قرمز، پیاز و جعفری، به همراه ۲ سوم نان بربری",
                productPic:["44joj.jpg"],
                productDiscount:"15",
                product:[{
                    pSId:"2p1s1",
                    productPrice:90000,
                    productSize:"یک سیخ",
                }
                ],
                productCat:["پرطرفدارها","کباب"],
                productRate:"جدید",
            },
            {
                pId:"2p2",
                productName:"سالاد فصل",
                productDetail:"یک نفره، دست ساز",
                productPic:["44salad.jpg"],
                productDiscount:"15",
                product:[{
                    pSId:"2p2s1",
                    productPrice:30000,
                    productSize:"",
                }
                ],
                productCat:["سالاد و پیش غذا"],
                productRate:"جدید",
            },
            {
                pId:"2p3",
                productName:"دوغ شیشه ای آبعلی",
                productDetail:"",
                productPic:["44abali.jpg"],
                productDiscount:"15",
                product:[{
                    pSId:"2p3s1",
                    productPrice:18000,
                    productSize:"",
                }
                ],
                productCat:["نوشیدنی"],
                productRate:"جدید",
            }
        ]

    },
    {
        id:3,
        name:"مرغ کنتاکی (KFC)",
        type:["رستوران"],
        icon:"19Icon.png",
        image:"19.jpg",
        rate:4.1,
        lowestCart:80000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"10900",
        timeOpen:"11:00",
        timeClose:"24:00",
        payment:"آنلاین، نقدی، اعتبار جایزه خرید",
        address:"بلوار خزر، بین دریایی ۳ و ۵، مرغ کنتاکی (KFC)",
        catTittle:"فست‌فود قدیمی, پیتزا, ساندویچ, سوخاری, برگر",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["پر‌طرفدارها","باکس ویژه","پیتزا خانواده","پیتزا","برگر","ساندویچ",
                    "سوخاری","ویژه","بشقاب","سالاد و پیش غذا","نوشیدنی","کباب ترکی","هات داگ","پاستا"],
        comments:[{
            cId:"1",
            userName:"علی",
            CDate:"۰۹ آذر ۱۴۰۲",
            cRate:"2",
            comment:"یعنی انگار از توی یخچال در آورده بودن مستقیم فرستادن. سرده سرد. همین باعث شد نفهمم طعمشو",
            deliveryItem:["سوپر زینگر"],
            delivered:["سوپر زینگر"],
            whoAnswer:"",
            answer:""
        },
        {
            cId:"2",
            userName:"ازاده",
            CDate:"۰۸ آذر ۱۴۰۲",
            cRate:"5",
            comment:"۳ تا سس ی جور از کچاپ فرستادن ..",
            deliveryItem:["قارچ سوخاری","ماشروم برگر","کوکا خانواده"],
            delivered:["قارچ سوخاری","ماشروم برگر","کوکا خانواده"],
            whoAnswer:"",
            answer:""
        }
        ],
        gift:"none",
        giftD:[],
        products:[
            {   
                pId:"3p1",
                productName:"پیتزا هات اسپشیال یک نفره",
                productDetail:"رست بیف، فیله مرغ مزه دار شده، ژامبون دودی",
                productPic:["19pizpo.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p1s1",
                    productPrice:238500,
                    productSize:"",
                }],
                productCat:["پیتزا"],
                productRate:3.9
            },
            {
                pId:"3p2",
                productName:"ماشروم برگر",
                productDetail:"گوشت گریل شده، پنیر گودا، قارچ بلنچ، پنیر مخصوص",
                productPic:["19mash.jpeg","19mash2.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p2s1",
                    productPrice:173500,
                    productSize:"",
                }],
                productCat:["برگر","ساندویچ"],
                productRate:4.1
            },
            {   
                pId:"3p3",
                productName:"فیله استریپس نرمال",
                productDetail:"۴ تکه فیله، سیب زمینی، سالاد کلم، نان بروچن، نوشابه قوطی",
                productPic:["19file.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p3s1",
                    productPrice:248500,
                    productSize:"",
                }],
                productCat:["سوخاری"],
                productRate:3.9,
            },
            {   
                pId:"3p4",
                productName:"پیتزا بلونیا یک نفره",
                productDetail:"رست بیف، قارچ",
                productPic:["19blunia.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p4s1",
                    productPrice:238500,
                    productSize:"",
                }],
                productCat:["پیتزا"],
                productRate:3.8,
            },
            {   
                pId:"3p5",
                productName:"پیتزا پپرونی دونفره",
                productDetail:"پپرونی؛ فلفل هالوپینو",
                productPic:["19pepe.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p5s1",
                    productPrice:361500,
                    productSize:"",
                }],
                productCat:["پیتزا"],
                productRate:4,
            },
            {   
                pId:"3p6",
                productName:"پیتزا میلانز یک نفره",
                productDetail:"فیله مرغ مزه دار شده، قارچ",
                productPic:["19milans.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p6s1",
                    productPrice:223500,
                    productSize:"",
                }],
                productCat:["پیتزا"],
                productRate:3.7,
            },
            {   
                pId:"3p7",
                productName:"پیتزا وجی تا یک نفره",
                productDetail:"گوجه، زیتون، بیبی کورن، قارچ، کدو",
                productPic:["19vita.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p7s1",
                    productPrice:218500,
                    productSize:"",
                }],
                productCat:["پیتزا"],
                productRate:4.1,
            },
            {   
                pId:"3p8",
                productName:"میت برگر",
                productDetail:"گوشت گریل شده، بیکن، پنیر گودا، سیب زمینی سوخاری",
                productPic:["19meat.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p8s1",
                    productPrice:169500,
                    productSize:"",
                }],
                productCat:["برگر"],
                productRate:3.9,
            },
            {   
                pId:"3p9",
                productName:"چیکن میت برگر",
                productDetail:"برگر گوشت، شنیسل گریل شده، پنیر گودا، بیکن، سیب زمینی سوخاری",
                productPic:["19chcken.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p9s1",
                    productPrice:189500,
                    productSize:"",
                }],
                productCat:["برگر"],
                productRate:3.7,
            },
            {   
                pId:"3p10",
                productName:"سوپر زینگر",
                productDetail:"۲ عدد شنیسل اسپایسی، پنیر گودا",
                productPic:["19zinger.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"3p10s1",
                    productPrice:179500,
                    productSize:"",
                }],
                productCat:["برگر"],
                productRate:4,
            }
        ]

    },
    {
        id:4, 
        name:"نان و شیرینی منان",
        type:["نانوایی","شیرینی"],
        icon:"03Icon.JPG",
        image:"03.jpg",
        rate:4.4,
        lowestCart:10000,
        discount:"10",
        deliveryType:"پیک فروشنده",
        deliveryIcon:"person-running",
        deliveryPrice:"27500",
        timeOpen:"07:30",
        timeClose:"23:00",
        payment:"آنلاین",
        address:"چهار راه آزادی، نبش سالخورده ۷، نان و شیرینی منان",
        catTittle:"",
        itemCats:[""],
        categories:["پر‌طرفدارها","شیرینی تر و دسری","تخمه","دونات ","شیرینی خشک","کوکی","بستنی و فالوده","نان فانتزی","متفرقه"],
        comments:[{
            cId:"1",
            userName:"ستار",
            CDate:"۱۳ آذر ۱۴۰۲",
            cRate:"3",
            comment:"متاسفانه به کیفیت وتازگی باراول نبود.انگار درفریزر نگهداشته شده بوده",
            deliveryItem:["شیرینی رولت موز و گردو"],
            delivered:["شیرینی رولت موز و گردو ۵۰۰ گرم"],
            whoAnswer:"",
            answer:""
        },
        {
            cId:"2",
            userName:"نادیا",
            CDate:"۲۰ شهریور ۱۴۰۲",
            cRate:"",
            comment:"من کیک هویج سفارش دادم اما شیرینی فرستادن که اصلا ربطی به کیک هویج نداشت",
            deliveryItem:["کیک هویج و گردو"],
            delivered:["کیک هویج و گردو یک کیلوگرم"],
            whoAnswer:"",
            answer:""
        },
            ],
        gift:"none",
        giftD:[],
        products:[
            {   
                pId:"4p1",
                productName:"شیرینی کشمشی",
                productDetail:"",
                productPic:["03kish.jpg"],
                productDiscount:"",
                product:[{
                    pSId:"4p1s1",
                    productPrice:85000,
                    productSize:"نیم کیلوگرم"
                }
                ],
                productCat:["پر‌طرفدارها","شیرینی خشک"],
                productRate:4.2,
            },
            {   
                pId:"4p2",
                productName:"تخمه آفتابگردان سیاه شور درجه یک",
                productDetail:"",
                productPic:["03tokhme.jpg"],
                productDiscount:"",
                product:[{
                    pSId:"4p2s1",
                    productPrice:10500,
                    productSize:"۵۰۰ گرم",
                }
                ],
                productCat:["تخمه"],
                productRate:4.6,
            }
        ]

    },
    {
        id:5, 
        name:"سوپر میوه محسن",
        type:["میوه"],
        icon:"04Icon.jpg",
        image:"04.jpg",
        rate:4.2,
        lowestCart:50000,
        discount:"",
        deliveryType:"پیک فروشنده",
        deliveryIcon:"person-running",
        deliveryPrice:"20000",
        timeOpen:"09:00",
        timeClose:"24:00",
        payment:"آنلاین، نقدی",
        address:"سه راه مدرس، خیابان شهید فرجی (دریای چهارم)، نبش کوچه امام حسن مجتبی، روبروی آژانس سفیر، سوپر میوه محسن",
        catTittle:"",
        itemCats:[""],
        categories:["میوه","میوه خاص","صیفی جات","سبزیجات","محصولات خانگی","ترشیجات و شوریجات","عسل و مربا"],
        comments:[{
            cId:"1",
            userName:"سمیه",
            CDate:"۱۷ مرداد ۱۴۰۰",
            cRate:"",
            comment:"سفارشم با دو ساعت تاخیر بدستم رسید",
            deliveryItem:["هویج","سیب زمینی","لوبیا سبز","پیاز زرد"],
            delivered:["هویج","سیب زمینی","لوبیا سبز","پیاز زرد"],
            whoAnswer:"",
            answer:""
        }],
        gift:"none",
        giftD:"",
        products:[
            {   
                pId:"5p1",
                productName:"خربزه مشهدی درجه ۱",
                productDetail:"",
                productPic:["04khar.jpg"],
                productDiscount:"",
                product:[{
                    pSId:"5p1s1",
                    productPrice:90000,
                    productSize:"۲ تا ۲.۵ کیلوگرم"
                },
                {   
                    pSId:"5p1s2",
                    productPrice:125000,
                    productSize:"۳ تا ۴ کیلوگرم"
                },
                {
                    pSId:"5p1s3",
                    productPrice:160000,
                    productSize:"۴ تا ۵ کیلوگرم"
                }
                ],
                productCat:["میوه"],
                productRate:5,
            },
            {
                pId:"5p2",
                productName:"ترشی کلم",
                productDetail:"محصولات خانگی",
                productPic:["04TKalam.jpg"],
                productDiscount:"",
                product:[{
                    pSId:"5p2s1",
                    productPrice:25000,
                    productSize:"یک شیشه (۵۰۰ گرم)",
                }
                ],
                productCat:["خانگی"],
                productRate:"جدید",
            }

        ]

    },
    {
        id:6, 
        name:"هایپر پروتئین جاپو",
        type:["پروتئین"],
        icon:"06Icon.jpg",
        image:"06.jpg",
        rate:"جدید",
        lowestCart:50000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"3500",
        timeOpen:"08:30",
        timeClose:"23:00",
        payment:"آنلاین، اعتبار جایزه خرید",
        address:"بلوار خزر، نبش خیابان طبرستان، هایپر پروتئین جاپو",
        catTittle:"",
        itemCats:[""],
        categories:["منجمد و نیمه آماده"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"none",
        giftD:"",
        products:[
            {   
                pId:"6p1",
                productName:"ناگت ستاره ای",
                productDetail:"ناگت ستاره ای فله ",
                productPic:["06nag.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"6p1s1",
                    productPrice:69500,
                    productSize:"۵۰۰ گرم",
                }
                ],
                productCat:["منجمد و نیمه آماده"],
                productRate:"جدید",
            },
            {
                pId:"6p2",
                productName:"شنیسل مرغ",
                productDetail:"فله با کیفیت بالا",
                productPic:["06shen.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"6p2s1",
                    productPrice:69500,
                    productSize:"۵۰۰ گرم",
                }
                ],
                productCat:["منجمد و نیمه آماده"],
                productRate:"جدید",
            }
        ]

    },
    {
        id:7,
        name:"کیک و کلوچه شاهرودی",
        type:["شیرینی","آجیل"],
        icon:"11Icon.jpg",
        image:"11.jpg",
        rate:4.5,
        lowestCart:50000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"5500",
        timeOpen:"11:00",
        timeClose:"23:00",
        payment:"آنلاین",
        address:"",
        catTittle:"",
        itemCats:[""],
        categories:["شیرینی خشک","کیک خشک","شیرینی سنتی","پیراشکی و دونات","نان شیرین"],
        comments:[{
            cId:"1",
            userName:"حامد",
            CDate:"۱۲ آذر ۱۴۰۲",
            cRate:5,
            comment:"شیرینی تازه و خوش مزه بود مرسی از شما",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"پاسخ مدیر فروشگاه",
            answer:"سپاس.ازاینکه فروشگاه ما رو انتخاب کردید.نوش جونتون"
        }],
        gift:"",
        giftD:"پیراشکی شکلاتی یک عدد رایگان با خرید حداقل ۲۰۰ هزار تومان",
        products:[
            {
                pId:"7p1",
                productName:"پای سیب",
                productDetail:"کیکی پای سیب، تخم مرغ، پودر شکر، حجم دهنده",
                productPic:["11pa.jpeg"],
                productDiscount:"",
                product:[{
                    pSId:"7p1s1",
                    productPrice:120000,
                    productSize:"۱ کیلوگرم (۲۰ عدد)",
                },
                {
                    pSId:"7p1s2",
                    productPrice:60000,
                    productSize:"۵۰۰ گرم (۱۰ عدد)",
                }
                ],
                productCat:["شیرینی خشک"],
                productRate:"جدید",
            },
            {
                pId:"7p2",
                productName:"نان قندی",
                productDetail:"نان قندی نرم ",
                productPic:["11nan.jpg"],
                productDiscount:"",
                product:[{
                    pSId:"7p2s1",
                    productPrice:17000,
                    productSize:"یک عدد",
                }
                ],
                productCat:["نان شیرین"],
                productRate:4.8,
            }
        ]

    },
    {
        id:8, 
        name:"قهوه موکا",
        type:["کافه","سایر"],
        icon:"01Icon.jpg",
        image:"01.jpg",
        rate:"جدید",
        lowestCart:20000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["نوشیدنی گرم","چای و دمنوش","قهوه","قهوه و شکلات"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"۳۰٪ تخفیف ویژه شما (سقف ۳۵۰۰۰ تومان)",
        products:[
            {
                pId:"8p1",
                productName:"هات چاکلت",
                productDetail:"پودر هات چاکلت",
                productPic:["01hot.jpg"],
                productDiscount:"",
                product:[{
                    pSId:"8p1s1",
                    productPrice:70000,
                    productSize:"کوچک (۲۲۰ میلی لیتر)",
                },
                {
                    pSId:"8p1s2",
                    productPrice:80000,
                    productSize:"بزرگ (۳۶۰ میلی لیتر)",
                },
                ],
                productCat:["نوشیدنی گرم"],
                productRate:"جدید",
            }
        ]

    },
    {
        id:9, 
        name:"کافه رستوران اوپه",
        type:["کافه","رستوران"],
        icon:"12I.jpeg",
        image:"12.jpg",
        rate:"4.5",
        lowestCart:30000,
        discount:"25",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"",
        products:[
            {
                pId:"1",
                productName:"",
                productDetail:"",
                productPic:[""],
                productDiscount:"",
                product:[{
                    pSId:"",
                    productPrice:000,
                    productSize:"",
                }],
                productCat:[""],
                productRate:"",
            }
        ]

    },
    {
        id:10, 
        name:"فست فود حبیب",
        type:["رستوران"],
        icon:"07Icon.png",
        image:"07.jpg",
        rate:"4.4",
        lowestCart:40000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"۳۰٪ تخفیف ویژه شما (سقف ۳۵۰۰۰ تومان)",
        products:[
            {
                pId:"1",
                productName:"",
                productDetail:"",
                productPic:[""],
                productDiscount:"",
                product:[{
                    pSId:"",
                    productPrice:000,
                    productSize:"",
                }],
                productCat:[""],
                productRate:"",
            }
        ]

    },
    {
        id:11, 
        name:"کافه فست فود ماکان",
        type:["کافه","رستوران"],
        icon:"08Icon.jpeg",
        image:"08.jpg",
        rate:"جدید",
        lowestCart:40000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"۳۰٪ تخفیف ویژه شما (سقف ۳۵۰۰۰ تومان)",
        products:[
            {
                pId:"1",
                productName:"",
                productDetail:"",
                productPic:[""],
                productDiscount:"",
                product:[{
                    pSId:"",
                    productPrice:000,
                    productSize:"",
                }],
                productCat:[""],
                productRate:"",
            }
        ]

    },
    {
        id:12, 
        name:"کافه فست فود ماتیکا",
        type:["کافه","رستوران"],
        icon:"05Icon.jpeg",
        image:"05.jpg",
        rate:"جدید",
        lowestCart:40000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"۳۰٪ تخفیف ویژه شما (سقف ۳۵۰۰۰ تومان)",
        products:[
            {
                pId:"1",
                productName:"",
                productDetail:"",
                productPic:[""],
                productDiscount:"",
                product:[{
                    pSId:"",
                    productPrice:000,
                    productSize:"",
                }],
                productCat:[""],
                productRate:"",
            }
        ]

    },
    {
        id:13, 
        name:"اپتیموس کنتاکی",
        type:["رستوران"],
        icon:"02Icon.jpg",
        image:"02.jpg",
        rate:"4.3",
        lowestCart:60000,
        discount:"50",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"۳۰٪ تخفیف ویژه شما (سقف ۳۵۰۰۰ تومان)",
        products:[
            {
                pId:"1",
                productName:"",
                productDetail:"",
                productPic:[""],
                productDiscount:"",
                product:[{
                    pSId:"",
                    productPrice:000,
                    productSize:"",
                }],
                productCat:[""],
                productRate:"",
            }
        ]

    },
    {
        id:14, 
        name:"فست فود آرش اژدر",
        type:["رستوران"],
        icon:"16Icon.jpeg",
        image:"16.jpg",
        rate:"4",
        lowestCart:20000,
        discount:"15",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"۳۰٪ تخفیف ویژه شما (سقف ۳۵۰۰۰ تومان)",
        products:[
            {
                pId:"1",
                productName:"",
                productDetail:"",
                productPic:[""],
                productDiscount:"",
                product:[{
                    pSId:"",
                    productPrice:000,
                    productSize:"",
                }],
                productCat:[""],
                productRate:"",
            }
        ]

    },
    {
        id:15, 
        name:"فلافل نوید اهوازی",
        type:["رستوران"],
        icon:"13Icon.jpg",
        image:"13.jpg",
        rate:"4.1",
        lowestCart:10000,
        discount:"",
        deliveryType:"اسنپ‌اکسپرس",
        deliveryIcon:"helmet-un",
        deliveryPrice:"12700",
        timeOpen:"09:30",
        timeClose:"22:00",
        payment:"آنلاین",
        address:"کوی آزادی، نبش آزادی ۸، قهوه موکا",
        catTittle:"",
        itemCats:["فست‌ فود","پیتزا","ساندویچ","برگر","سوخاری"],
        categories:["نوشیدنی گرم","قهوه","پودر چای و قهوه"],
        comments:[{
            cId:"",
            userName:"",
            CDate:"",
            cRate:"",
            comment:"",
            deliveryItem:[""],
            delivered:[""],
            whoAnswer:"",
            answer:""
        }],
        gift:"",
        giftD:"۳۰٪ تخفیف ویژه شما (سقف ۳۵۰۰۰ تومان)",
        products:[
            {
                pId:"1",
                productName:"",
                productDetail:"",
                productPic:[""],
                productDiscount:"",
                product:[{
                    pSId:"",
                    productPrice:000,
                    productSize:"",
                }],
                productCat:[""],
                productRate:"",
            }
        ]

    }
]


const typesCat = [
    {
        typesCatName:"رستوران",
        typesCatarray: [
            {
                typeName:"فست‌ فود",
                typePic:"fastfoodI.png",
                hasMore:"true",
                isMore:"",
                typeMore:[{
                    typeMoreName:"پیتزا",
                    typeMorePic:"pizzaI.png"
                },{
                    typeMoreName:"ساندویچ",
                    typeMorePic:"sandwichI.png"
                },{
                    typeMoreName:"برگر",
                    typeMorePic:"new_burgerI.png"
                },{
                    typeMoreName:"سوخاری",
                    typeMorePic:"friedI.png"
                },{
                    typeMoreName:"پاستا",
                    typeMorePic:"pastaI.png"
                },{
                    typeMoreName:"استیک",
                    typeMorePic:"stakeI.png"
                }]
            },
            {
                typeName:"ایرانی",
                typePic:"iraniI.png",
                hasMore:"true",
                isMore:"",
                typeMore:[{
                    typeMoreName:"کباب",
                    typeMorePic:"kebabI.png"
                },{
                    typeMoreName:"سنتی",
                    typeMorePic:"pizzaI.png"
                },{
                    typeMoreName:"پلوی ایرانی",
                    typeMorePic:"poloye-iraniI.png"
                },{
                    typeMoreName:"خورشت",
                    typeMorePic:""
                },{
                    typeMoreName:"مرغ",
                    typeMorePic:"morghI.png"
                },{
                    typeMoreName:"گیلانی",
                    typeMorePic:"guilanI.png"
                }]
            },
            {
                typeName:"کباب",
                typePic:"kebabI.png",
                hasMore:"true",
                isMore:"",
                typeMore:[{
                    typeMoreName:"کباب گوشت",
                    typeMorePic:"kababI.png"
                },{
                    typeMoreName:"جوجه کباب",
                    typeMorePic:"joojeI.png"
                }]
            },
            {
                typeName:"سالاد",
                typePic:"saladI.png",
                isMore:"none",
                hasMore:"false",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                }]
            },
            {
                typeName:"دریایی",
                typePic:"seaI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                }]
            },
            {
                typeName:"بین الملل",
                typePic:"internationalI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                }]
            },
        ]
    },
    {
        typesCatName:"کافه",
        typesCatarray: [
            {
                typeName:"غذا",
                typePic:"pizza-cafeI.png",
                hasMore:"true",
                isMore:"",
                typeMore:[{
                    typeMoreName:"صبحانه",
                    typeMorePic:"sobhaneI.png"
                },]
            },
            {
                typeName:"نوشیدنی گرم",
                typePic:"ghahvevahotchocolateI.png",
                hasMore:"true",
                isMore:"",
                typeMore:[{
                    typeMoreName:"قهوه",
                    typeMorePic:"ghahveI.png"
                },{
                    typeMoreName:"چای و دمنوش",
                    typeMorePic:"chaiI.png"
                }]
            },
        ]
    },
    {
        typesCatName:"نانوایی",
        typesCatarray: [
            {
                typeName:"سنگک",
                typePic:"bread_sangakI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                },]
            },
            {
                typeName:"بربری",
                typePic:"bread_barbariI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                },]
            },
            {
                typeName:"لواش",
                typePic:"bread_lavashI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                },]
            },
            {
                typeName:"تافتون",
                typePic:"bread_taftoonI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                },]
            }
        ]
    },
    {
        typesCatName:"سایر",
        typesCatarray: [
            {
                typeName:"قهوه و شکلات",
                typePic:"ghahve_va_shokolatI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                },]
            },
            {
                typeName:"محصولات طبیعی و محلی",
                typePic:"mahsoolat_tabeiI.png",
                hasMore:"false",
                isMore:"none",
                typeMore:[{
                    typeMoreName:"",
                    typeMorePic:""
                },]
            }
        ]
    }
]