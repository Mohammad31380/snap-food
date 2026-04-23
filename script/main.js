const leftContent = document.querySelector("#leftContent")
const itemTypes = document.querySelectorAll(".botHeaderItem")
const pageOneCategories = document.querySelectorAll(".category")

let searchedProduct = []
let searchedRes = []
let ResId = ""
let ResName =""
let ResDeli =""
let ResDeliPrice =""
let ResType = ""
let priceBeforeDis
let priceAfterDis
let filteredItems = []
let priceRangedArray = []
let typedItems = []
let typedItemsGet = []
let itemsMoreCat = []
let productsFindedArray = []
let selectedType = ""
let chosenType = ""
let productsId = 0;
let itemComents = []
let workDayFlag = true;
let itemSelectedId;
let selectedCat;
let cart = [];
let catContent = 1;
let bookedCart = []
let searchHistorySave = []
let locat = 0

function findTypedItems(typeSelected){
  typedItems = []
  items.forEach((item)=>{
    let result= item.type.find((e)=>{
      return e == typeSelected
    })
    if(result){
      typedItems.push(item)
    }
  })
  // console.log(typedItems);
}
// function saveTypedItems(typedItemsToSave){
//   localStorage.setItem("typedItemsNew",JSON.stringify(typedItemsToSave))
// }
// function getTypedItems(){
//   typedItemsGet = JSON.parse(localStorage.getItem("typedItemsNew"))
//   console.log(typedItemsGet);
// }
function createItem(_item){
  // console.log(_item);
  let result;
  if(_item.deliveryPrice == "رایگان")result = _item.deliveryPrice
  else result = _item.deliveryPrice + "تومان"
  let dis = ""
  if(_item.discount == "")dis = "none"
       leftContent.innerHTML += `<div id="${_item.id}" class="item">
        <div class="itemTop">
          <img src="./assets/${_item.image}" alt="">
          <span class="discount ${dis}">${_item.discount}%</span>
          <span class="copens ${_item.gift}">
            <i class="fa-solid fa-gift"></i>
            ${_item.giftD}
          </span>
        </div>
        <div class="itemBot">
          <span class="itemName">${_item.name}</span>
          <span class="rate">
          <img class="" src="./assets/star.png" alt="">
          ${_item.rate}</span>
          <span class="types">${_item.catTittle}</span>
          <div class="delivery">
            <i class="fa-solid fa-${_item.deliveryIcon} deliIcon"></i>
            <span class="deliType">${_item.deliveryType}</span>
            <span class="deliPrice">${result}</span>
          </div>
        </div>
        <div class="itemI">
          <img class="" src="./assets/${_item.icon}" alt="">
        </div>
      </div>`
      
}
function createItem2(_item, loc){
  let result;
  if(_item.deliveryPrice == "رایگان")result = _item.deliveryPrice
  else result = _item.deliveryPrice + "تومان"
  let dis = ""
  if(_item.discount == "")dis = "none"
  loc.innerHTML += `<div id="${_item.id}" class="item">
   <div class="itemTop">
     <img src="./assets/${_item.image}" alt="">
     <span class="discount ${dis}">${_item.discount}%</span>
     <span class="copens ${_item.gift}">
       <i class="fa-solid fa-gift"></i>
       ${_item.giftD}
     </span>
   </div>
   <div class="itemBot">
     <span class="itemName">${_item.name}</span>
     <span class="rate">
     <img class="" src="./assets/star.png" alt="">
     ${_item.rate}</span>
     <span class="types">${_item.catTittle}</span>
     <div class="delivery">
       <i class="fa-solid fa-${_item.deliveryIcon} deliIcon"></i>
       <span class="deliType">${_item.deliveryType}</span>
       <span class="deliPrice">${result}</span>
     </div>
   </div>
   <div class="itemI">
     <img class="" src="./assets/${_item.icon}" alt="">
   </div>
 </div>`
}
function createItemsType(mainArray){
  leftContent.innerHTML=""
  mainArray.forEach((item)=>{
    createItem(item)
  })
  findItemsProducts()
}
function findItemsCat(cType){
  let finded = typesCat.find((tC)=>{
    return tC.typesCatName == cType
  })
  if(finded){
    createItemCat(finded.typesCatarray)
    rightContentCat.style.display = "flex"
  }else{
    rightContentCat.style.display = "none"
  }
}
function createItemCat(_find){
  rightContentCat.innerHTML = 
  `<div class="">
  <span>
    <img class="none" src="" alt="">
    همه دسته‌بندی‌ها</span>
  <i class="fa-solid fa-chevron-left none"></i>
  </div>`
  _find.forEach((item)=>{
    // console.log(item);
    rightContentCat.innerHTML +=
  `<div class="${item.hasMore}">
  <span>
  <img src="./assets/${item.typePic}" alt="">${item.typeName}</span>
  <i class="fa-solid fa-chevron-left ${item.isMore}"></i>
  </div>`
  })
  findItemsSecondCat()
}
function findItemsSecondCat(){
  const contentCat = document.querySelectorAll(".rightContentCat > .true")
  contentCat.forEach((cat)=>{
    cat.addEventListener("click", ()=>{
      // console.log(cat.innerText);
      // pro1.innerText = cat.innerText
      catContent = 2
      createSecondCatArray(cat.innerText)
    })
  })
  
}
function createSecondCatArray(cat){
  // console.log(cat);
  typesCat.forEach((i)=>{
        i.typesCatarray.forEach((b)=>{
          // console.log(b.typeName);
          if(b.typeName == cat){
            // console.log(cat);
            selectedType = b.typeName
            itemsMoreCat = b.typeMore
            // console.log(itemsMoreCat);
          }else{
            b.typeMore.forEach((f)=>{
              if(f.typeMoreName == cat){
                selectedType = b.typeName
                itemsMoreCat = b.typeMore
              }
            })
          }
        })
      })
      // console.log(itemsMoreCat);
      createItemSecondCat(itemsMoreCat)
      backItemCat()
      rightContentCat.style.display = "none"
      rightContentCat2.style.display = "flex"
}
function createItemSecondCat(_moreCat){
  // console.log(filteredItems);
  // console.log(typedItems);
  rightContentCat2.innerHTML = `
  <div id="returnCat" class="">
    <span>
    <i class="fa-solid fa-chevron-right"></i>
    بازگشت
    </span>
  </div>
  <div class="">
  <span>
    <img class="none" src="" alt="">
    همه ${selectedType} ها</span>
  <i class="fa-solid fa-chevron-left none"></i>
  </div>`
  _moreCat.forEach((item)=>{
    // console.log(item);
    rightContentCat2.innerHTML +=
  `<div class="">
  <span>
  <img src="./assets/${item.typeMorePic}" alt="">${item.typeMoreName}</span>
  </div>`
  })
  // console.log(_moreCat);
  findItemsProductsCatSelected()
}
function backItemCat(){
  returnCat.addEventListener("click", ()=>{
  // leftContent.innerHTML = ""
  // console.log(selectedType);
  createSelectedMoreCatItems("ایرانی")
  rightContentCat.style.display = "flex"
  rightContentCat2.style.display = "none"
  selectedCat = "همه دسته‌بندی‌ها"
  filtered()
  pro1.innerText = ""
  catContent = 1
})
}
function findItemsProducts(){           /* get click on items */
  const items = document.querySelectorAll(".item")
  midContent.innerHTML = ""
  // console.log(items);
  items.forEach((l)=>{
    l.addEventListener("click", ()=>{
      locat = 1
      // console.log(l.id);
      midContent.innerHTML = ""
      // console.log(typedItems);
      findProductsRes(l.id)
      itemSelectedId = l.id
      doingGood(typedItems, l.id)
      appLocate.style.display = "flex"
      pro1.innerText = ResName
      res1.innerText = ResType
      appLocate.style.top = "80px"
      botHeader.style.display = "none"
    })
    
  })
}
function doingGood(array, _id){
      itemFinded = array.find((iFf)=>{
        return iFf.id == _id
      })
      searchBar.name = 3
      searchPlaceHolder(itemFinded.name)
      productsFindedArray = itemFinded.products;
      createItemsProductsCat(itemFinded);
      createCatsH3(itemFinded)
      createItemsProductsDetail(itemFinded)
      createItemsProductsDelivery(itemFinded)
      itemComents = itemFinded.comments
      content1.style.display = "none"
      content2.style.display = "none"
      content3.style.display = "flex"
      content4.style.display = "none"
}
function createItemsProductsCat(item){
  // console.log(item.categories);
  let num = 0;
  item.categories.forEach((c)=>{
    // console.log(c);
    
    if(num == 0){
      rightContentB.innerHTML = `<input id="${num + "i"}" type="radio" name="box" checked>
          <a href="#${"catId" + num}"><label for="${num + "i"}">${c}</label></a>`
    }else{
      rightContentB.innerHTML += `<input id="${num + "i"}" type="radio" name="box">
          <a href="#${"catId" + num}"><label for="${num + "i"}">${c}</label></a>`
    }
    
    // console.log(num);
    num++
  })
  bubbleUp()
}
function createCatsH3(item){
  let num = 0;
  item.categories.forEach((c)=>{
    // console.log(c);
    // console.log(num);
    const h3 = document.createElement("h3")
    const h3D = document.createElement("div")
    h3D.className = "midContentItems"
    h3.id = "catId" + num
    h3.innerText = c
    midContent.appendChild(h3)
    midContent.appendChild(h3D)
    num++
  })
  findItemsProductsCat()
}
function findItemsProductsCat(){
  const pItems = document.querySelectorAll(".midContent > h3")
  
  pItems.forEach((pI)=>{
    // console.log(pI.innerText);
    productsFindedArray.forEach((pA)=>{
        pA.productCat.forEach((pp)=>{
          if(pI.innerText == pp){
            createItemsProduct(pA, pI.nextElementSibling)
          }

        })
      })

  })
  findProductSelectedModal()
  findSelectedProductToAddCart()
  createFromCart()
  checkCartProducts()
  increaseItemProductsAddCartBtn()
  decreaseItemProductsAddCartBtn()
  increaseProductValueInCart()
  decreaseProductValueInCart()
  setProductValueFromCat()
  checkEmptyCart()
  const trashBtn3 = document.querySelectorAll(".trash3")
  trashBtn3.forEach((t)=>{
    t.addEventListener("click", ()=>{
      deleteFromCat(t.id.slice(1, t.id.length))
    })
  })
}
function createItemsProduct(_product, locat){
  locat.innerHTML += 
    `<div id="${_product.pId}" class="midContentI">
    <div class="midContentIT">
      <div class="midContentITR">
        <span class="sapn1">${_product.productName}</span>
        <span class="span2">${_product.productDetail}</span>
      </div>
      <div class="midContentITL">
        <img src="./assets/${_product.productPic[0]}" alt="">
      </div>
    </div>
    <div id="midContentIB${productsId}" class="midContentIB"></div>
  </div>`
  const resF = document.querySelector(`#midContentIB${productsId}`)
  
  // console.log(productsId);
  let priceId = 0
  _product.product.forEach((pp)=>{
    // console.log(pp.productPrice);
   resF.innerHTML+= 
       `<div class="midContentIBI">
        <div class="">
          <span id="productDetailSize">${pp.productSize}</span>
          <div class="">
            <span class="" id="productDetailDis${productsId + priceId}"></span>
            <div class="">
              <span id="productDetailprice${productsId+priceId}" class="span1"></span>
              <span id="productDetailprice" class="span2">${pp.productPrice}تومان</span>
            </div>
          </div>
        </div>
        <span id="${pp.pSId}" class="addProductToCart">افزودن</span>
        <div class="valueContainer">
          <span id="u${pp.pSId}" class="span1 deleteFromCat trash3"><i class="fa-solid fa-trash"></i></span>
          <span id="y${pp.pSId}" class="span2 decreaseB"><i class="fa-solid fa-minus"></i></span>
          <span id="p${pp.pSId}" class="span3 productNumber2">1</span>
          <span id="b${pp.pSId}" class="span4 increaseB">+</span>
        </div>
      </div>`
      // console.log(_product);
      if(_product.productDiscount){
        const productDetailDis = document.getElementById(`productDetailDis${productsId+priceId}`)
        const productDetailprice = document.getElementById(`productDetailprice${productsId+priceId}`)
        // console.log(pp.productPrice);
        productDetailDis.className = "productDetailDis"
        productDetailDis.innerText = "%"+ _product.productDiscount
        productDetailprice.innerText = pp.productPrice + "تومان"
        let discounted = 100 - _product.productDiscount
        // console.log(productDetailprice.nextElementSibling.innerText);
        productDetailprice.nextElementSibling.innerText = (pp.productPrice * (discounted/100)) + "تومان"
      }
      priceId++
      
  })
  productsId++
}
function createItemsProductsDetail(itemF){
  rightContentT.innerHTML = 
    `<div class="rightContentTD">
      <img id="ressIcon" src="./assets/${itemF.icon}" alt="">
      <div class="">
        <span class="sapn1">
          <img src="./assets/star.png" alt="">
          ${itemF.rate}</span>
          <span class="" id="itemDis"></span>
        <span id="ressName" class="sapn2">${itemF.name}</span>
      </div>
    </div>
    <button id="productBtn" class="${itemF.id}">
      <i></i>
      <span>اطلاعات و نظرات</span>
    </button>`
    if(itemF.discount){
      itemDis.className = "itemDis"
      itemDis.innerText = "%" + itemF.discount
    }
    findItemSelectedDetail()
}
function createItemsProductsDelivery(itemD){
  let result;
  if(itemD.deliveryPrice == "رایگان")result = itemD.deliveryPrice
  else result = itemD.deliveryPrice + "تومان"
  // console.log(itemD);
  leftContentM.innerHTML = 
  `<i class="fa-solid fa-${itemD.deliveryIcon}"></i>
  <span>${itemD.deliveryType}</span>
  <span>${result}</span>`
}
function findItemsProductsCatSelected(){
  // console.log(filteredItems);
  const catItem = [...document.querySelectorAll("#rightContentCat > div")]
  // console.log(catItem);
  catItem.forEach((cI)=>{
    cI.addEventListener("click", ()=>{
      // console.log(cI.innerText.trim());
      // console.log(filteredItems);
      createItemsProductsCatSelected(cI.innerText.trim())
      // console.log(filteredItems);
      selectedCat = cI.innerText.trim()
      if(cI.innerText.trim() == "همه دسته‌بندی‌ها"){
        pro1.innerText = ""
      }else{
        pro1.innerText = cI.innerText.trim()
      }
    })
  })
  
}
function createItemsProductsCatSelected(cat){
  // console.log(filteredItems);
  // console.log(cat);
  findItemsProductsMoreCatSelected(cat)
  // console.log(cat);
      leftContent.innerHTML = ""
      if(cat == "همه دسته‌بندی‌ها"){
        // console.log(filteredItems);
        createItemsType(filteredItems)
        // filtered()
      }else{
        // console.log(cat);
        createSelectedMoreCatItems(cat)
      }
}
function findItemsProductsMoreCatSelected(_itemCat){
  // console.log(filteredItems);
  // console.log(1);
  const catItem2 = [...document.querySelectorAll("#rightContentCat2 > div")]
  catItem2.forEach((cI2)=>{
    cI2.addEventListener("click", ()=>{
      // console.log(cI2.innerText.trim());
      // console.log(_itemCat);
      createItemsProductsMoreCatSelected(cI2.innerText.trim(), _itemCat)
    })
    })
}
function createItemsProductsMoreCatSelected(moreCatSelected, itemMoreCat){
  // console.log(filteredItems);
  leftContent.innerHTML = ""
      if(moreCatSelected == `همه ${itemMoreCat} ها`){
        // console.log(1);
        createSelectedMoreCatItems(itemMoreCat)
      }else if((moreCatSelected == "بازگشت")){
        // console.log(2);
        // console.log(filteredItems);
        
        createItemsProductsCatSelected("همه دسته‌بندی‌ها")
        filtered()
      }else{
        createSelectedMoreCatItems(moreCatSelected)
      }
}
function createSelectedMoreCatItems(moreCatSelected){
  // console.log(moreCatSelected);
  // console.log(filteredItems);
  filteredItems.forEach((i)=>{
        i.itemCats.forEach((c)=>{
          if(c == moreCatSelected){
            // console.log(i);
            createItem(i)
            
          }
        })
      })
  findItemsProducts()
}
function findItemSelectedDetail(){
  productBtn.addEventListener("click", ()=>{
    modalBg.style.display = "block"
    itemDetailModal.style.display = "block"
    let itemSF = typedItems.find((finded)=>{
      return finded.id == productBtn.className
    })
    createItemSelectedDetail(itemSF)
  })
}
function createItemSelectedDetail(_itemSelectedBtn){
  itemDetailModalTopTRImg.src = `./assets/${_itemSelectedBtn.icon}`
  itemDetailModalName.innerText = _itemSelectedBtn.name
  itemDetailModalCatTittle.innerText = _itemSelectedBtn.catTittle
  itemDetailModalAddress.innerText = _itemSelectedBtn.address
  itemDetailModalPay.innerText = _itemSelectedBtn.payment
  itemDetailModalLowP.innerText =_itemSelectedBtn.lowestCart + "تومان"
  itemDetailModalBotRate.innerText = _itemSelectedBtn.rate
  // console.log(_itemSelectedBtn.comments.length);
  itemDetailModalBotC.innerText = `از مجموع ۴,۰۰۶ امتیاز و ${_itemSelectedBtn.comments.length} نظر`
  const date = new Date()
  const time = date.getHours() + ":" + date.getMinutes()
  if(time < _itemSelectedBtn.timeClose & time > _itemSelectedBtn.timeOpen){
    itemDetailModalSituation.innerText = "باز"
    itemDetailModalSituation.style.color = "var(--green)"
  }else{
    itemDetailModalSituation.innerText = "بسته"
    itemDetailModalSituation.style.color = "red"
  }
  itemDetailModalWorkTime.innerText = `امروز از ساعت ${_itemSelectedBtn.timeOpen} تا ${_itemSelectedBtn.timeClose}`
  itemDetailModalBotB.innerHTML = ""
  const wDay = document.querySelectorAll("#wwDay")
  wDay.forEach((w)=>{
    w.innerText =  `${_itemSelectedBtn.timeOpen}          ${_itemSelectedBtn.timeClose}`
  })
  if(_itemSelectedBtn.comments[0].cId){
    _itemSelectedBtn.comments.forEach((c)=>{
      itemDetailModalBotB.innerHTML += 
      `<div class="itemDetailModalBotBItem">
        <div class="itemDetailModalBotBItemR">
          <div class="itemDetailModalBotBItemRName">${c.userName}</div>
          <div class="itemDetailModalBotBItemRDate">${c.CDate}</div>
          <div class="itemDetailModalBotBItemRRate">
            <img src="./assets/star.png" alt="">
            ${c.cRate}
          </div>
        </div>
        <div class="itemDetailModalBotBItemL">
          <div class="itemDetailModalBotBItemLComent">${c.comment}</div>
          <div id="itemDetailModalBotBItemLDeli${c.cId}" class="itemDetailModalBotBItemLDeli">
          </div>
          <div id="itemDetailModalBotBItemLAnswer${c.cId}" class="">
          </div>
        </div>
      </div>`
      const deliId = document.getElementById(`itemDetailModalBotBItemLDeli${c.cId}`)
      c.delivered.forEach((cd)=>{
        deliId.innerHTML += 
        `<span>${cd}</span>`
      })
      const answerId = document.getElementById(`itemDetailModalBotBItemLAnswer${c.cId}`)
      if(c.answer){
        answerId.className = "itemDetailModalBotBItemLAnswer"
        answerId.innerHTML = 
        `<span>${c.whoAnswer}</span>
          <p>${c.answer}</p>`
      }
  }) 
  }
  
}
function findProductSelectedModal(){
  const itemProducts = document.querySelectorAll("#midContent > div > div > .midContentIT")
  // console.log(1);
  itemProducts.forEach((product)=>{
    product.addEventListener("click", ()=>{
      // console.log(product);
      modalBg.style.display = "block"
      productDetailModal.style.display = "block"
      createProductSelectedModal(product.parentElement.id)
      checkModalAddCartBtn()
      findmodalSelectedProductToAddCart()
      increaseModalItemProductsAddCartBtn()
      decreaseModalItemProductsAddCartBtn()
      const trashBtn2 = document.querySelector(".trash2")
      trashBtn2.addEventListener("click", ()=>{
          deleteFromCat(trashBtn2.id.slice(1, trashBtn2.id.length))
          setProductValueFromCat()
          checkModalAddCartBtn()
        })
    })
  })
}
function createProductSelectedModal(_product){
  productDetailModalTopLB.innerHTML = ""
  let findedProduct = productsFindedArray.find((p)=>{
    return p.pId == _product
  })
  // console.log(findedProduct);
  productDetailModalImg.src = "./assets/"+ findedProduct.productPic[0]
  productDetailModalName.innerText = findedProduct.productName
  productDetailModalRate.innerText = findedProduct.productRate
  productDetailModalDetail.innerText = findedProduct.productDetail
  findedProduct.product.forEach((f)=>{
    productDetailModalTopLB.innerHTML +=  
      `<div class="productDetailModalTopLBItem">
        <div class="">
          <span id="productDetailModalSize">${f.productSize}</span>
          <div class="">
            <span class="" id="productDetailModalDis"></span>
            <div class="">
              <span id="productDetailModalprice1" class="span1"></span>
              <span id="productDetailModalprice2" class="span2">${f.productPrice}</span>
            </div>
          </div>
        </div>
        <span id="l${f.pSId}" class="addToCartModal ">افزودن</span>
        <div class="valueContainer">
          <span id="f${f.pSId}" class="span1 trash2"><i class="fa-solid fa-trash"></i></span>
          <span id="g${f.pSId}" class="span2 decreaseB2"><i class="fa-solid fa-minus"></i></span>
          <span id="h${f.pSId}" class="span3 productNumber3">1</span>
          <span id="j${f.pSId}" class="span4 increaseB2">+</span>
        </div>
      </div>`
      // console.log(findedProduct);
      if(findedProduct.productDiscount){
        // console.log(findedProduct);
        productDetailModalDis.className = "productDetailModalDis"
        productDetailModalDis.innerText = "%"+ findedProduct.productDiscount
        productDetailModalprice1.innerText = f.productPrice
        let discounted = 100 - findedProduct.productDiscount
        // console.log(discounted);
        productDetailModalprice2.innerText = f.productPrice * (discounted/100)
      }
  })
  let comentsFinded = []
  itemComents.forEach((_coment)=>{
    _coment.deliveryItem.forEach((d)=>{
      if(d == findedProduct.productName){
        comentsFinded.push(_coment)
      }
    })
  })
  productDetailModalBot.innerHTML = ""
  comentsFinded.forEach((cF)=>{
    // console.log(1);
    productDetailModalBot.innerHTML += 
    `<div class="itemDetailModalBotBItem">
      <div class="itemDetailModalBotBItemR">
        <div class="itemDetailModalBotBItemRName">${cF.userName}</div>
        <div class="itemDetailModalBotBItemRDate">${cF.CDate}</div>
        <div class="itemDetailModalBotBItemRRate">
          <img src="./assets/star.png" alt="">
          ${cF.cRate}
        </div>
      </div>
      <div class="itemDetailModalBotBItemL">
        <div class="itemDetailModalBotBItemLComent">${cF.comment}</div>
        <div id="itemDetailModalBotBItemLDeli${cF.cId}" class="itemDetailModalBotBItemLDeli">
        </div>
        <div id="itemDetailModalBotBItemLAnswer${cF.cId}" class="">
        </div>
      </div>
    </div>`
    const deliId = document.getElementById(`itemDetailModalBotBItemLDeli${cF.cId}`)
        cF.delivered.forEach((cd)=>{
          deliId.innerHTML += 
          `<span>${cd}</span>`
        })
    const answerId = document.getElementById(`itemDetailModalBotBItemLAnswer${cF.cId}`)
        if(cF.answer){
          answerId.className = "itemDetailModalBotBItemLAnswer"
          answerId.innerHTML = 
          `<span>${cF.whoAnswer}</span>
            <p>${cF.answer}</p>`
        }

  })
  
  if(comentsFinded.length == 0){
    nazarat.style.display = "none"
  }else{
    nazarat.style.display = "block"
  }
  
}
function bubbleUp(){
  const labels = document.querySelectorAll("#rightContentB  label")
  labels.forEach((l)=>{
    l.addEventListener("click", ()=>{
      l.parentElement.click()
    })
  })
}
                                                   /* SEARCH */
const searchBar = document.getElementById("searchBar")
const searchHistoryModal = document.getElementById("searchHistory")
function searchPlaceHolder(holder){
  fakeSearchBoxValue.innerText = "جست‌وجو در " + holder
  // console.log(searchBar.placeholder);
}
function search(){
  searchedProduct = []
  if(searchBar.name == 1)createSearchedArray(items)
  else if(searchBar.name == 2)createSearchedArray(typedItems)
  else if(searchBar.name == 3) content3Search()
  // console.log(searchBar.name);
  // console.log(searchedRes);
  // console.log(searchedProduct);
  checkCartProducts()
  setProductValueFromCat()
  findSelectedProductToAddCart()
  decreaseItemProductsAddCartBtn()
  increaseItemProductsAddCartBtn()
}
function createSearchedArray(selectedArray){
  searchedRes = selectedArray.filter((item)=>{
    item.products.forEach((ـproduct)=>{
      if(ـproduct.productName.includes(searchBar.value)){
        searchedProduct.push(ـproduct)
      }
    })
    return item.name.includes(searchBar.value)
})
  if(searchBar.value.trim() == ""){
    searchHistory.style.display = "block"
    searchRes.style.display = "none"
    searchProducts.style.display = "none"
    searchHint.style.display = "block"
  }else{
    searchHistory.style.display = "none"
    searchRes.style.display = "block"
    searchProducts.style.display = "flex"
    searchHint.style.display = "none"
    createSearchedRes(searchedRes)
    createSearchedProduct(searchedProduct)
  }
}
function createSearchedRes(resArray){
  searchResLength.innerText = "مشاهده همه (" + resArray.length + ")"
  // console.log(resArray);
  if(resArray.length != 0){
    searchResFirstItemName.innerText = resArray[0].name
  }else{
    searchRes.style.display = "none"
    // searchResFirstItemName.innerText = ""
  }
  
}
function createSearchedProduct(productArrar){
  searchProductsItems.innerHTML = ""
  searchProductLength.innerText = "مشاهده همه (" + productArrar.length + ")"
  if(productArrar.length != 0){
    let tool = 1
    if(productArrar.length > 1) tool =2
    let isDis = "none"
    for(let i = 0 ; i<tool; i++ ){
      priceAfterDis = productArrar[i].product[0].productPrice
      findProductsRes(productArrar[i].pId.charAt(0))
      if(productArrar[i].productDiscount){
        isDis= "" 
        calcuteDiscount(productArrar[i].product[0].productPrice, productArrar[i].productDiscount)}
        searchProductsItems.innerHTML += `
              <div class="searchProductsItem">
                <div class="searchProductsItemTop">
                  <img src="./assets/${productArrar[i].productPic[0]}" alt="">
                  <div class="searchProductsItemInfo">
                    <span class="span1">${productArrar[i].productName}  ${productArrar[i].product[0].productSize}</span>
                    <span class="span2">${ResName}</span>
                  </div>
                </div>
                <div class="searchProductsItemBot">
                  <span>
                    ${ResDeli}
                    ${ResDeliPrice}
                  </span>
                  <div class="searchProductsItemPrice">
                    <span class="span1 ${isDis}">${productArrar[i].productDiscount}%</span>
                    <span class="span2 ${isDis}">${productArrar[i].product[0].productPrice}</span>
                    <span class="span3">${priceAfterDis}تومان</span>
                  </div>
                </div>
              </div>`
    }
  }else{
    // searchProductsItems.innerHTML = ""
    searchProducts.style.display = "none"
  } 
}
function findProductsRes(productId){
  items.find((item)=>{
    if(item.id == productId){
      ResId = item.id
      ResType = item.type[0]
      ResName = item.name
      ResDeli = item.deliveryType
      ResDeliPrice = item.deliveryPrice
    }
  })
}
function calcuteDiscount(firstPrice, discount){
  priceAfterDis = firstPrice *(100-discount) / 100
}
function createRessContainer(){
  searchedRes.forEach((Res)=>{
    createItem2(Res, content4Items)
  })

}
function createProductsContainer(){
  searchedProduct.forEach((item)=>{
    let isDis = "none"
    findProductsRes(item.pId.charAt(0))
    if(item.productDiscount){
      priceAfterDis=item.product[0].productPrice
      isDis= ""} 
    calcuteDiscount(item.product[0].productPrice, item.productDiscount)
    content4Items.innerHTML += `
        <div id="${ResId}" name="${item.pId}" class="searchedItem">
          <span class="span1">${ResName}</span>
          <span class="span2">${ResDeli} ${ResDeliPrice}</span>
          <img src="./assets/${item.productPic[0]}" alt="">
          <div class="">
            <img src="./assets/star.png" alt="">
            <span class="span3">${item.productRate}</span>
            <span class="span4">(39نظر)</span>
          </div>
          <span class="span5">${item.productName}</span>
          <div class="">
            <span class="span6 ${isDis}">${item.productDiscount}%</span>
            <span class="span7">${priceAfterDis}تومان</span>
          </div>
        </div>`
  })
  findProductsRes2()
}
function content3Search(){
  // console.log(productsFindedArray);
  midContent.innerHTML = ""
  if(searchBar.value.trim() == ""){
    // console.log(1);
    createCatsH3(itemFinded)
  }else{
    const h3 = document.createElement("h3")
    const h3D = document.createElement("div")
    h3D.className = "midContentItems"
    // h3.id = "catId" + num
    h3.innerText = "نتایج جست و جو"
    midContent.appendChild(h3)
    midContent.appendChild(h3D)
    productsFindedArray.forEach((p)=>{
      if(p.productName.includes(searchBar.value)){
        createItemsProduct(p, h3D)
      }
    })
    findProductSelectedModal()
  }
}
function findProductsRes2(){
  const products = document.querySelectorAll("#content4Items > div")
  products.forEach((product)=>{
    product.addEventListener("click", ()=>{
      findProductsRes(product.attributes.name.value.slice(0, product.attributes.name.value.indexOf("p")))
      // console.log(ResId);
      res1.innerText = ResType
      createFromCart()
      // console.log(product.attributes.name.value);
      midContent.innerHTML=""
      doingGood(items, product.id)
      findProductSearched(product.attributes.name.value)
      appLocate.style.display = "flex"
      pro1.innerText = ResName
      appLocate.style.top = "80px"
    })
  })
}
function findProductSearched(_productId){
  const ResProducts = [...document.querySelectorAll("#midContent > div > div")]
  // console.log(ResProducts);
  let productSel;
  productSel = ResProducts.find((rP)=>{
    return rP.id == _productId
  })
  // console.log(productSel);
  productSel.firstElementChild.click()
}
function createSearchHistory(){
  searchHistoryModal.innerHTML = ""
  searchHistorySave.forEach((search)=>{
    searchHistoryModal.innerHTML +=`
    <div class="searchHistoryItem">
    <div class="searchHistoryItemValue">
      <i class="fa-solid fa-clock-rotate-left"></i>
      <span>${search}</span>
    </div>
    <i class="fa-solid fa-x deleteSearchHistoryBtn"></i>
  </div>`
  })
  SearchHistorySelect()
  deleteSearchHistory()
}
function deleteSearchHistory(){
  const deleteSearchHistoryBtn = document.querySelectorAll(".deleteSearchHistoryBtn")
  deleteSearchHistoryBtn.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      // console.log(btn.previousElementSibling.innerText);
      searchHistorySave = searchHistorySave.filter((s)=>{
        return s != btn.previousElementSibling.innerText.trim()
      })
      setSearchHistory()
      getSearchHistory()
    })
  })
}
function SearchHistorySelect(){
  const searchHistoryItemValue = document.querySelectorAll(".searchHistoryItemValue")
  searchHistoryItemValue.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      // console.log(btn.innerText);
      searchBar.value = btn.innerText
      search()
    })
  })
}

searchBar.addEventListener("input", ()=>{
  search()
  if(searchBar.value.trim() == ""){
    xmark.style.display = "none"
    glass.style.display = "block"
  }else {
    glass.style.display = "none"
    xmark.style.display = "block"
  }
})
xmark.addEventListener("click", ()=>{
  searchBar.value = ""
  search()
})
fakeSearchBox.addEventListener("click", ()=>{
  if(searchBar.name < 3){
    modalBg.style.display = "block"
    searchHint.style.display = "block"
    searchModal.style.display = "flex"
    searchBar.focus()
  }else {
    searchModal.style.display = "flex"
    searchModalMore.style.display = "none"
  }
  searchBar.focus()
  getSearchHistory()
  // createSearchHistory()
  // deleteSearchHistory()
})
searchResMore.addEventListener("click", ()=>{
  let result = searchHistorySave.find((s)=>{
    return s == searchBar.value
  })
  if(!result)searchHistorySave.unshift(searchBar.value.trim())
  setSearchHistory()
  content4Items.innerHTML =""
  content1.style.display = "none"
  content2.style.display = "none"
  botHeader.style.display = "none"
  content4.style.display = "block"
  createRessContainer()
  modalBg.style.display = "none"
  searchModal.style.display = "none"
  findItemsProducts()
  typedItems = searchedRes
  content3.style.display = "none"
})
searchProductsMore.addEventListener("click", ()=>{
  let result = searchHistorySave.find((s)=>{
    return s == searchBar.value
  })
  if(!result)searchHistorySave.unshift(searchBar.value.trim())
  setSearchHistory()
  content4Items.innerHTML =""
  content1.style.display = "none"
  content2.style.display = "none"
  botHeader.style.display = "none"
  content4.style.display = "block"
  createProductsContainer()
  modalBg.style.display = "none"
  searchModal.style.display = "none"
  content3.style.display = "none"
})
searchIcon.addEventListener("click", ()=>{
  if(searchBar.name < 3){
    modalBg.style.display = "block"
    searchHint.style.display = "block"
    searchModal.style.display = "flex"
    searchBar.focus()
  }else {
    searchModal.style.display = "flex"
    searchModalMore.style.display = "none"
  }
  searchBar.focus()
})
content3.addEventListener("click", ()=>{
  searchModal.style.display = "none"
})
                                       /* FILTER */
function filtered(){
  // console.log(selectedCat);
  // console.log(filteredItems);
  let num = 0

  let all = true;
  let gift1 = "false"
  let discount1 = ""
  let delivery = ""

  if(ch1.checked){
    gift1 = ""
    all = false;
    num++
  }
  if(ch2.checked){
    discount1 = 60
    all = false;
    num++
  }
  if(ch3.checked){
    delivery = "اسنپ‌اکسپرس"
    all = false;
    num++
  }
  if(all){
    // console.log(filteredItems);
    filteredItems = typedItems
  }


  if(num <= 1){
    filter1(gift1, discount1, delivery, all)
    priceRange()
  }
  if(num == 2){
    filter2(gift1, discount1, delivery)
    priceRange()
  }
  if(num == 3){
    filter3(gift1, discount1, delivery)
    priceRange()
  }
    // console.log(filteredItems);
}
function filter1(_gift1, _discount1, _delivery, _all){
filteredItems = typedItems.filter((item)=>{
    // console.log(gift1, discount1);
    return (item.gift == _gift1 || (item.discount > 0 && item.discount < _discount1) ||
     item.deliveryType == _delivery || _all) && catTest(item)
  })
  // console.log(filteredItems);    
  createItemsType(filteredItems)  
}
function filter2(_gift1, _discount1, _delivery){
filteredItems = typedItems.filter((item)=>{
    // console.log(gift1, discount1);
    return ((item.gift == _gift1 || (item.discount > 0 && item.discount < _discount1)) && item.deliveryType == _delivery && catTest(item)) ||
    (item.gift == _gift1 && ((item.discount > 0 && item.discount < _discount1) || item.deliveryType == _delivery) && catTest(item)) 
  })
  // console.log(filteredItems); 
  createItemsType(filteredItems)     
}
function filter3(_gift1, _discount1, _delivery){
filteredItems = typedItems.filter((item)=>{
    // console.log(gift1, discount1);
    return (item.gift == _gift1 && (item.discount > 0 && item.discount < _discount1) && item.deliveryType == _delivery && catTest(item))
  })
  // console.log(filteredItems);  
  createItemsType(filteredItems)  
} 

ch1.addEventListener("change", filtered)
ch2.addEventListener("change", filtered)
ch3.addEventListener("change", filtered)
// ch4.addEventListener("change", console.log(42))
p1.addEventListener("change", filtered)
p2.addEventListener("change", filtered)
p3.addEventListener("change", filtered)
p4.addEventListener("change", filtered)

                                         /*  PRICERANGE  */
function priceRange(){

  if(p1.checked){
    createItemsType(filteredItems) 
  }
  if(p2.checked){
    filteredItems = filteredItems.filter((item)=>{
      return item.lowestCart <= 30000
    })
    createItemsType(filteredItems) 
  }
  if(p3.checked){
    filteredItems = filteredItems.filter((item)=>{
      return item.lowestCart > 30000 && item.lowestCart < 50000
    })
    createItemsType(filteredItems) 
  }
  if(p4.checked){
    filteredItems = filteredItems.filter((item)=>{
      return item.lowestCart >= 50000
    })
    createItemsType(filteredItems) 
  }
  
}
function catTest(_item){
  // console.log(selectedCat);
  
  if(selectedCat == "همه دسته‌بندی‌ها"){
    return true
  }else{
  let isThere = _item.itemCats.find((c)=>{
    return c == selectedCat
  })  
  if(isThere)return true
  else return false
  }
  
}
                                        /* ADD TO CART */
function findSelectedProductToAddCart(){
  const addToCartBtns = document.querySelectorAll(".addProductToCart")
  // console.log(addToCartBtns);
  addToCartBtns.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      // console.log(cart);
      // checkCart(btn.id)
      cart.push(btn.id + "*1")
      setCartToStorage()
      createFromCart()   
      findmodalSelectedProductToAddCart()
      changeProductValueInCart()
      checkEmptyCart()
      increaseProductValueInCart()
      decreaseProductValueInCart()
      btn.style.display = "none"
      btn.nextElementSibling.style.display = "flex"
    })
  })
  checkCartProducts()
}
function createFromCart(){
  const catItem = document.querySelector(".leftContentB2")
  catItem.innerHTML = ""
  // console.log(ResId);
  cart.forEach((c)=>{
    if(c.slice(0, c.indexOf("p")) == ResId)findProductWithId(c)
  })
  calcuteTotalPrice()
  delPrice.innerText = ResDeliPrice
  const trashBtn1 = document.querySelectorAll(".trash1")
  trashBtn1.forEach((t)=>{
    t.addEventListener("click", ()=>{
      deleteFromCat(t.id.slice(1, t.id.length))
    })
  })
}
function findProductWithId(_productId){
  let indexOfP = _productId.indexOf("p")
  let indexOfS = _productId.indexOf("s")
  let indexOfN = _productId.indexOf("*")
  let resId = _productId.slice(0, indexOfP)
  let productId = _productId.slice(0, indexOfS)
  let productSizeId = _productId.slice(0, indexOfN)
  let productNum = _productId.slice(indexOfN + 1, _productId.length)
  // console.log(_productId);
  // console.log(resId);
  // console.log(productId);
  // console.log(productSizeId);

  let catDeliveryPrice;

  let catProductName;
  let catProductDiscount;


  let catProductSize;
  let catProductPrice;

  items.forEach((item)=>{
    if(item.id == resId){
      catResName = item.name
      catDeliveryPrice = item.deliveryPrice
    } 
    item.products.forEach((p)=>{
      if(p.pId == productId){
        catProductName = p.productName
        catProductDiscount = p.productDiscount
      }
      p.product.forEach((pS)=>{
        if(pS.pSId == productSizeId){
          catProductSize = pS.productSize
          catProductPrice = pS.productPrice
        }
      })
    })
  })
  
  createCatItem(productSizeId, catProductName, catProductDiscount, catProductSize, catProductPrice, productNum);
  calcuteTotalPrice(catDeliveryPrice)
}
function createCatItem(_productSizeId ,_catProductName, _catProductDiscount, _catProductSize, _catProductPrice, _productNum){
  const catItem = document.querySelector(".leftContentB2")
  let isDis = "";
  
  let realPrice = _catProductPrice
  if(_catProductDiscount == "")isDis = "none"
  else{
    calcuteDiscount(_catProductPrice, _catProductDiscount)
    realPrice = priceAfterDis
  }
  catItem.innerHTML+=`
  <div rel="${_productNum}" data-price="${_catProductPrice}" class="leftContentB2Item">
    <h3>${_catProductName}  ${_catProductSize}</h3>
    <div class="leftContentB2ItemD">
      <div class="leftContentB2ItemDRight">
        <span class="${isDis}">%${_catProductDiscount}</span>
        <div class="">
          <span class="span1 firstPrice ${isDis}">${_catProductPrice}تومان</span>
          <span id="${_catProductDiscount}" name="${_productNum}" class="span2 mainPrice">${realPrice}تومان</span>
        </div>
      </div>
      <div class="leftContentB2ItemDLeft">
        <span id="t${_productSizeId}" class="span1 trash1"><i class="fa-solid fa-trash"></i></span>
        <span id="d${_productSizeId}" class="span2 decrease"><i class="fa-solid fa-minus"></i></span>
        <span id="productNumber" class="span3 productNumber">${_productNum}</span>
        <span id="i${_productSizeId}" class="span4 increase">+</span>
      </div>
    </div>
  </div>`
  const trashBtn = document.getElementById("t"+_productSizeId)
  const minusBtn = document.getElementById("d"+_productSizeId)
  if(_productNum == 1){
    trashBtn.style.display = "block"
    minusBtn.style.display = "none"
  }else {
    trashBtn.style.display = "none"
    minusBtn.style.display = "block"
  }
}
function calcuteTotalPrice(){
  const mainPrice = document.querySelectorAll(".mainPrice")
  
  let result = 0
  let cartNum = 0

  if(ResDeliPrice != "رایگان" && mainPrice.length != 0) result = parseInt(ResDeliPrice)  
  

  mainPrice.forEach((price)=>{
    
    // console.log(price.innerText);
    result += parseInt(price.innerText)*parseInt(price.attributes.name.value)   
    cartNum += parseInt(price.attributes.name.value)   
  })

  totalPrice.innerText = result
  cattNumber.innerText = `سبد خرید(${cartNum})`
  // console.log(result);
  calcuteFirstPrice(mainPrice)
  calcuteBenefit()
}
function calcuteBenefit(){
  profit.innerText = 0
  let deliValue= 0
  if(ResDeliPrice != "رایگان")deliValue = ResDeliPrice
  if(firstPriceTotal.innerText != 0){
    profit.innerText = firstPriceTotal.innerText - (totalPrice.innerText - deliValue)
  }
  
}
function calcuteFirstPrice(_price){
  let result = 0
  _price.forEach((p)=>{
    if(p.id){
      result += ((parseInt(p.innerText)*100)/(100-p.id))*parseInt(p.attributes.name.value)   
    }else{
      result += parseInt(p.innerText)*parseInt(p.attributes.name.value) 
    }
    
  })
  firstPriceTotal.innerText = result
}
function checkCartProducts(){
  const _btns = document.querySelectorAll(".addProductToCart")
  let indexOfE 

  _btns.forEach((b)=>{
    b.style.display = "block"
    b.nextElementSibling.style.display = "none"
  })
  // console.log(cart);
  cart.forEach((productId)=>{
    indexOfE = productId.indexOf("*")
    _btns.forEach((btnId)=>{
      // console.log(btnId);
      if(productId.slice(0, indexOfE) == btnId.id){
        // console.log(1);
        btnId.style.display = "none"
        btnId.nextElementSibling.style.display = "flex"
      }
    })
  })
  
}
function checkCartBtnToClear(){
  const _btns = document.querySelectorAll(".addProductToCart")
  let indexOfE 
  // console.log(cart);
  _btns.forEach((btnId)=>{
      
    // console.log(btnId);
    btnId.style.display = "block"
    btnId.nextElementSibling.style.display = "none"
      
  })
}
function increaseProductValueInCart(){
  const increaseBtn = document.querySelectorAll(".increase")
  // console.log(increaseBtn);
  increaseBtn.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      // console.log(btn.id);
      btn.previousElementSibling.innerText++
      changeProductValueInCart(btn.id.slice(1, btn.id.length), btn.previousElementSibling.innerText, btn.previousElementSibling)
      // console.log(btn.id);
    })
  })
}
function decreaseProductValueInCart(){
  const decreaseBtn = document.querySelectorAll(".decrease")
  // console.log(increaseBtn);
  decreaseBtn.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      // console.log(btn.id);
      
      if(parseInt(btn.nextElementSibling.innerText) == 1){
        return
      }else{
        btn.nextElementSibling.innerText--
        changeProductValueInCart(btn.id.slice(1, btn.id.length), btn.nextElementSibling.innerText, btn.nextElementSibling)
      }
      
      // console.log(btn.id);
    })
  })
}
function changeProductValueInCart(_productId, _productValue){
  // console.log(_productId, _productValue);
  let indexOfE;
  let index;
  cart.forEach((c)=>{
    indexOfE = c.indexOf("*")
    // console.log(c.slice(0, indexOfE), _productId);
    if(c.slice(0, indexOfE) == _productId){
      index = cart.indexOf(c)      
      cart[index] = _productId + "*" + _productValue
      // console.log(cart);
      setCartToStorage()
      getCartFromStorage()
      createFromCart()
      increaseProductValueInCart()
      decreaseProductValueInCart()
      setProductValueFromCat()
    }
  })
  // console.log(cart);
  // changeCartIcon(_btn)
}
function decreaseItemProductsAddCartBtn(){
  const decreaseBBtn =document.querySelectorAll(".decreaseB")
  decreaseBBtn.forEach((iB)=>{
    iB.addEventListener("click", ()=>{
      // console.log(iB.id);
      if(parseInt(iB.nextElementSibling.innerText) == 1){
        return
      }else{
        iB.nextElementSibling.innerText--
        changeProductValueInCart(iB.id.slice(1, iB.id.length), iB.nextElementSibling.innerText, iB.nextElementSibling)
      }
      // console.log(iB.id.slice(1, iB.id.length), iB.nextElementSibling.innerText);
    })
  })
}
function increaseItemProductsAddCartBtn(){
  const increaseBBtn =document.querySelectorAll(".increaseB")
  increaseBBtn.forEach((iB)=>{
    iB.addEventListener("click", ()=>{
      // console.log(iB.id);
      iB.previousElementSibling.innerText++
      // console.log(iB.id.slice(1, iB.id.length), iB.previousElementSibling.innerText);
      changeProductValueInCart(iB.id.slice(1, iB.id.length), iB.previousElementSibling.innerText, iB.previousElementSibling)
    })
  })
}
function setProductValueFromCat(){
  // console.log(1);
  const productvalue =document.querySelectorAll(".productNumber2")
  productvalue.forEach((p)=>{
    cart.forEach((c)=>{
      if(c.slice(0, c.indexOf("*")) == p.id.slice(1, p.id.length)){
        p.innerText = c.slice(c.indexOf("*") + 1, c.length)
        if(p.innerText == 1){
          p.previousElementSibling.previousElementSibling.style.display = "block"
          p.previousElementSibling.style.display = "none"
        }else {
          p.previousElementSibling.previousElementSibling.style.display = "none"
          p.previousElementSibling.style.display = "block"
        }
      }
    })
  })
}
function checkModalAddCartBtn(){
  const modalBtns = document.querySelectorAll(".addToCartModal")
  modalBtns.forEach((mB)=>{
    mB.style.display = "block"
    mB.nextElementSibling.style.display = "none"
  })
  modalBtns.forEach((mB)=>{
    cart.forEach((c)=>{
      if(c.slice(0, c.indexOf("*")) == mB.id.slice(1, mB.id.length)){
        // console.log(1);
        mB.style.display = "none"
        mB.nextElementSibling.style.display = "flex"
      }

    })
  })
  setModalProductValueFromCat()
}
function setModalProductValueFromCat(){
  // console.log(1);
  const productvalue =document.querySelectorAll(".productNumber3")
  productvalue.forEach((p)=>{
    cart.forEach((c)=>{
      if(c.slice(0, c.indexOf("*")) == p.id.slice(1, p.id.length)){
        p.innerText = c.slice(c.indexOf("*") + 1, c.length)
        if(p.innerText == 1){
          p.previousElementSibling.previousElementSibling.style.display = "block"
          p.previousElementSibling.style.display = "none"
        }else {
          p.previousElementSibling.previousElementSibling.style.display = "none"
          p.previousElementSibling.style.display = "block"
        }
      }
    })
  })
}
function findmodalSelectedProductToAddCart(){
  const addToCartBtns = document.querySelectorAll(".addToCartModal")
  // console.log(addToCartBtns);
  addToCartBtns.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      // console.log(btn.id);
      cart.push(btn.id.slice(1, btn.id.length) + "*1")
      setCartToStorage()
      createFromCart()
      checkCartProducts()
      checkEmptyCart()
      // increaseModalItemProductsAddCartBtn()
      // decreaseModalItemProductsAddCartBtn()
      btn.style.display = "none"
      btn.nextElementSibling.style.display = "flex"
    })
  })
  checkCartProducts()
}
function decreaseModalItemProductsAddCartBtn(){
  const decreaseBBtn =document.querySelectorAll(".decreaseB2")
  decreaseBBtn.forEach((iB)=>{
    iB.addEventListener("click", ()=>{
      // console.log(iB.id);
      if(parseInt(iB.nextElementSibling.innerText) == 1){
        return
      }else{
        iB.nextElementSibling.innerText--
        changeProductValueInCart(iB.id.slice(1, iB.id.length), iB.nextElementSibling.innerText)
        setModalProductValueFromCat()
      }
      // console.log(iB.id.slice(1, iB.id.length), iB.nextElementSibling.innerText);
    })
  })
}
function increaseModalItemProductsAddCartBtn(){
  const increaseBBtn =document.querySelectorAll(".increaseB2")
  // console.log(1);
  increaseBBtn.forEach((iB)=>{
    iB.addEventListener("click", ()=>{
      // console.log(iB.id);
      iB.previousElementSibling.innerText++
      // console.log(iB.id.slice(1, iB.id.length), iB.previousElementSibling.innerText);
      changeProductValueInCart(iB.id.slice(1, iB.id.length), iB.previousElementSibling.innerText)
      setModalProductValueFromCat()
    })
  })
}
function checkEmptyCart(){
  const leftContentBb2 =document.querySelector("#leftContentBb2")
  leftContentB.style.display = "block"
  emptyCart.style.display = "none"
  if(leftContentBb2.childElementCount == 0){
    leftContentB.style.display = "none"
    emptyCart.style.display = "flex"
  }
}
function changeCartIcon(_btn){
  // console.log(_btn.previousElementSibling);
  let value = _btn.innerText
  _btn.previousElementSibling.style.display = "block"
  _btn.previousElementSibling.previousElementSibling.style.display = "none"
  if(value == 1){
    _btn.previousElementSibling.style.display = "none"
    _btn.previousElementSibling.previousElementSibling.style.display = "block"
  }
}
function deleteFromCat(_id){
  // console.log(_id);
  cart = cart.filter((c)=>{
    return c.slice(0, c.indexOf("*")) != _id
  })
  // console.log(cart);
  setCartToStorage()
  getCartFromStorage()
  createFromCart()
  checkCartProducts()
  increaseProductValueInCart()
  decreaseProductValueInCart()
  checkEmptyCart()
}
function createReceiptCart(){
  bookedCart.forEach((product)=>{
    receiptModalItems.innerHTML +=`
    <div class="receiptModalItem">
    <div class="receiptModalItemTop">
      <img src="${product.icon}" alt="">
      <span class="span1">${product.name}</span>
      <span class="span2">${product.date}</span>
    </div>
    <div class="receiptModalItemMid">
      <span class="span1">نظرتان را درباره این سفارش به اشتراک بگذارید.</span>
      <span class="span2">ثبت نظر</span>
    </div>
    <div class="receiptModalItemBot">
      <div class="receiptModalItemBotLeft">
        <i class="fa-solid fa-circle-exclamation"></i>
        <span id="${product.id}" class="receiptBtn">مشاهده فاکتور</span>
      </div>
      <div class="receiptModalItemBotRight">
        <i class="fa-solid fa-rotate"></i>
        <span>سفارش مجدد</span>
      </div>
    </div>
  </div>`
  })
}
function createMoreReceipt(_id){
  // console.log(_id);
  // moreReceiptModalDetail.innerHTML = ""
  let result = bookedCart.find((product)=>{
    return product.id == _id
  })
  moreReceiptModalResName.innerText = result.name
  moreReceiptModalTotalPrice.innerText = result.price + "تومان"
  moreReceiptModalDeli.innerText = result.deli + "تومان"
  if(result.deli == "رایگان")moreReceiptModalDeli.innerText = result.deli
  moreReceiptModalBenefit.innerText = result.benefit + "تومان"
  moreReceiptModalPaid.innerText = result.paid + "تومان"
  moreReceiptModalDetail.innerHTML = ""
  result.products.forEach((p)=>{
    moreReceiptModalDetail.innerHTML += `
    <span class="span1">${p.pName}${p.pNum}x</span>
    <span class="span2">${p.pPrice} تومان</span>
    <hr class="hr1">`
    
  })
}

clearCart.addEventListener("click", ()=>{
  clearCartModal.style.display = "block"
  modalBg.style.display = "block"
})
clearCartBtn.addEventListener("click", ()=>{
  clearCartModal.style.display = "none"
  modalBg.style.display = "none"
  clearCartFromLocalStorage()
})
cancelClearCartBtn.addEventListener("click", ()=>{
  clearCartModal.style.display = "none"
  modalBg.style.display = "none"
})
bookCart.addEventListener("click", ()=>{
  let result = []
  const products = document.querySelectorAll(".leftContentB2 > div")
  products.forEach((p)=>{
    result.push({
      pName: p.firstElementChild.innerText,
      pNum: p.attributes.rel.value,
      pPrice:p.dataset.price
    })
  })
  let time = new Date().toLocaleString('fa-IR');
  bookedCart.push(
  {
    id: bookedCart.length+1,
    name: ressName.innerText,
    icon: ressIcon.attributes.src.value,
    date: time,
    price: firstPriceTotal.innerText,
    deli: ResDeliPrice,
    benefit: profit.innerText,
    paid: totalPrice.innerText,
    products: result
  })
  // console.log(bookedCart);
  setBookedCartToLocalStorage()
  clearCartFromLocalStorage()

})
receipt.addEventListener("click", ()=>{
  modalBg.style.display = "block"
  receiptModal.style.left = 0
  receiptModal.style.visibility = "visible"
  receiptModalItems.innerHTML = ""
  createReceiptCart()
  const receiptBtn = document.querySelectorAll(".receiptBtn")
  receiptBtn.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      createMoreReceipt(btn.id)
      // modalBg.style.display = "block"
      modalBg2.style.display = "block"
      moreReceiptModal.style.display = "block"
    })
  })
  if(receiptModalItems.innerHTML == ""){
    receiptModalItems.innerHTML = "شما هنوز هیچ سفارشی ندادید"
  }
})
                                             /* LOCAL STORAGE */
function setCartToStorage(){
  localStorage.setItem("cartContainer", JSON.stringify(cart))
}
function getCartFromStorage(){
  if(JSON.parse(localStorage.getItem("cartContainer"))) cart = JSON.parse(localStorage.getItem("cartContainer"))
  else cart = []
}
function clearCartFromLocalStorage(){
  cart = cart.filter((c)=>{
    return(c.slice(0, c.indexOf("p")) != ResId)
  })
  setCartToStorage()
  getCartFromStorage()
  createFromCart()
  calcuteTotalPrice()
  checkCartBtnToClear()
  checkEmptyCart()
}
function setBookedCartToLocalStorage(){
  localStorage.setItem("cartBooked", JSON.stringify(bookedCart))
}
function getBookedCartFromLocalStorage(){
  if(JSON.parse(localStorage.getItem("cartBooked"))) bookedCart = JSON.parse(localStorage.getItem("cartBooked"))
  else bookedCart = []
}
function setSearchHistory(){
  localStorage.setItem("searchHistory", JSON.stringify(searchHistorySave))
}
function getSearchHistory(){
  if(JSON.parse(localStorage.getItem("searchHistory")))searchHistorySave = JSON.parse(localStorage.getItem("searchHistory"))
  else searchHistorySave = []
  createSearchHistory()
}
                                              /* SLIDER */
let slideNum = 0
let slideNum1 = 0
let slideNum2 = 0

var number = 0
var newS = 0
var newL = 0

var bestS = 0
var bestL = 0

var disS = 0
var disL = 0
let arr = []

let test;

function makeSlider(number){
  const sliderContainer = document.querySelectorAll(".sliderContainer")  
  sliderContainer.forEach((slider)=>{
    let array =[]
    switch (slider.parentElement.previousElementSibling.innerText) {
      case "تازه‌ها در اسنپ‌فود":
        array = items.filter((item)=>{
          return item.rate == "جدید"
        })
        break;
      case "برترین‌ها":
        array = items.filter((item)=>{
          return item.rate > 3
        })
        break;
      case "دارای تخفیف":
        array = items.filter((item)=>{
          return item.discount != ""
        })
        break;
    
      default:
        break;
    }
    createDiv(number, array, slider, slider.parentElement.previousElementSibling.innerText)
    arr = items.filter((item)=>{
      return (item.discount != "" || item.rate > 3 || item.rate == "جدید")
    })
    typedItems = arr
  })
}
function createDiv(_number, _array, _sliderContainer, _sliderName){
  let danger = 0;
  let motherDivNum = Math.ceil(_array.length/_number)
  _sliderContainer.style.width = motherDivNum * 100 + "%"
  _sliderContainer.innerHTML = ""
  for(let j = 0; j < motherDivNum; j++){
      let div = document.createElement("div")
      div.className = "slides"
      div.style.width = (motherDivNum * 100)/motherDivNum + "%"
      for(let i = 0; i<_number; i++){
        danger++    
        if(danger == _array.length + 1)break    
        let result = document.createElement("div")
        result.className = "slide"
        createItem2(_array[danger-1], result)
        result.style.width = "calc(100%/"+ _number+")"
        div.appendChild(result)
      } 
      _sliderContainer.appendChild(div)
  }

    number = _number
  switch (_sliderName) {
    case "تازه‌ها در اسنپ‌فود":
      newS = motherDivNum
      newL = _array.length
      
      break;
    case "برترین‌ها":
      bestS = motherDivNum
      bestL = _array.length
      break;
    case "دارای تخفیف":
      disS = motherDivNum
      disL = _array.length
      break;
  
    default:
      break;
  }

}
function moveLeft(_slides, _slidesNumber, _slideLength, _itemNumber, _slideId){
  if(_slideId == 1){
    _slideNum = slideNum
  }
  if(_slideId == 2){
    _slideNum = slideNum1
  }
  if(_slideId == 3){
    _slideNum = slideNum2
  }
  // console.log(_slideNum);
  // console.log(_slidesNumber, _slideLength, _itemNumber);
  // console.log(_slideLength % _slidesNumber);
  // console.log((_slideLength % _slidesNumber != 0));
  if(_slideLength % _itemNumber != 0 && _slideNum == _slidesNumber-2){
    // console.log(_slideNum);
    if(_slideNum == 0){
      _slides.style.right = (_slideNum+((_slideLength%_itemNumber)/_itemNumber))*-100 +"%" 
          // console.log(_slideNum+((_slideLength%_itemNumber)/_itemNumber));
          _slideNum = (_slideNum+((_slideLength%_itemNumber)/_itemNumber))
    }else{
      _slides.style.right = (_slideNum+((_slideLength%_itemNumber)/_itemNumber))*-100 +"%" 
          _slideNum = (_slideNum+((_slideLength%_itemNumber)/_itemNumber))
    }
  }else if(_slideNum < _slidesNumber-1.75){
    // console.log(_slideNum);
    _slideNum++
    _slides.style.right = _slideNum*-100 +"%" 
  }
  if(_slideId == 1){
    slideNum = _slideNum
  }
  if(_slideId == 2){
    slideNum1 = _slideNum
  }
  if(_slideId == 3){
    slideNum2 = _slideNum
  }
}
function moveRight(_slides, _slidesNumber, _slideLength, _itemNumber, _slideId){
  if(_slideId == 1){
    _slideNum = slideNum
  }
  if(_slideId == 2){
    _slideNum = slideNum1
  }
  if(_slideId == 3){
    _slideNum = slideNum2
  }
  // console.log(_slideNum);
  // console.log(_slidesNumber, _slideLength, _itemNumber);
  if(_slideLength % _itemNumber != 0 && _slideNum > 0 && _slideNum < 1){
    // console.log(_slideNum);
    _slideNum = 0
    _slides.style.right = (_slideNum)*-100 +"%" 
  }else if(_slideNum < _slidesNumber && _slideNum >= 1){
    // console.log(_slideNum);
    _slideNum-- 
    // console.log(_slideNum);
    _slides.style.right = _slideNum*-100 +"%" 
  }else if(_slideNum == 0){
    _slides.style.right = (_slideNum)*-100 +"%" 
  }
  if(_slideId == 1){
    slideNum = _slideNum
  }
  if(_slideId == 2){
    slideNum1 = _slideNum
  }
  if(_slideId == 3){
    slideNum2 = _slideNum
  }
}

newInSfRBtn.addEventListener("click", ()=>{
  let slides = newInSfRBtn.parentElement.firstElementChild
  // console.log(slides);
  moveRight(slides, newS, newL, number, 1)
})
newInSfLBtn.addEventListener("click", ()=>{
  let slides = newInSfLBtn.parentElement.firstElementChild
  // console.log(slides);
  moveLeft(slides, newS, newL, number, 1)
})
bestSliderRight.addEventListener("click", ()=>{
  let slides = bestSliderLeft.parentElement.firstElementChild
  // console.log(slides);
  moveRight(slides, bestS, bestL, number, 2)
})
bestSliderLeft.addEventListener("click", ()=>{
  let slides = bestSliderRight.parentElement.firstElementChild
  // console.log(slides);
  moveLeft(slides, bestS, bestL, number, 2)
})
disSliderRight.addEventListener("click", ()=>{
  let slides = disSliderRight.parentElement.firstElementChild
  // console.log(slides);
  moveRight(slides, disS, disL, number, 3)
})
disSliderLeft.addEventListener("click", ()=>{
  let slides = disSliderLeft.parentElement.firstElementChild
  // console.log(slides);
  moveLeft(slides, disS, disL, number, 3)
})
window.addEventListener("resize", ()=>{
  if(window.innerWidth < 700){
    if(test == 2){
      test = 1
      slideNum = 0
      slideNum1 = 0
      slideNum2 = 0
      newInSfRBtn.click()
      bestSliderRight.click()
      disSliderRight.click()
    }
      makeSlider(1)
  }else if(window.innerWidth < 1000){
    if(test == 3 || test == 1){
      console.log(1);
      test = 2
      slideNum = 0
      slideNum1 = 0
      slideNum2 = 0
      newInSfRBtn.click()
      bestSliderRight.click()
      disSliderRight.click()
    }
      makeSlider(2)
  }else if(window.innerWidth < 1300){
      if(test == 4 || test == 2){
        test = 3
        slideNum = 0
        slideNum1 = 0
        slideNum2 = 0
        newInSfRBtn.click()
        bestSliderRight.click()
        disSliderRight.click()
      }
      makeSlider(3)
  }else {
    if(test == 3){
      test = 4
      slideNum = 0
      slideNum1 = 0
      slideNum2 = 0
      newInSfRBtn.click()
      bestSliderRight.click()
      disSliderRight.click()
    }
      makeSlider(4)
  }
  if(locat == 0){
    findItemsProducts()
  }
})
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", ()=>{
  getCartFromStorage()
  getBookedCartFromLocalStorage()
  if(window.innerWidth < 700){
    makeSlider(1)
    test = 1
  }else if(window.innerWidth < 1000){
    makeSlider(2)
    test = 2
  }else if(window.innerWidth < 1300){
    makeSlider(3)
    test = 3
  }else {
    makeSlider(4)
    test = 4
  }
  findItemsProducts()
})

itemTypes.forEach((type)=>{
  type.addEventListener("click",()=>{
    // leftContent.innerHTML = ""
    rightContentCat.innerHTML = ""
    midContent.innerHTML = ""
    chosenType = type.innerText
    searchPlaceHolder(type.innerText)
    findTypedItems(type.innerText)
    filteredItems = typedItems
    selectedCat = "همه دسته‌بندی‌ها"
    // console.log(filteredItems);
    // getTypedItems()
    createItemsType(typedItems)
    findItemsCat(type.innerText)
    // findItemsSecondCat()
    findItemsProductsCatSelected()
    content1.style.display = "none"
    content2.style.display = "block"
    botHeader.style.display = "none"
    // rightContentCat.style.display = "flex"
    content4.style.display = "none"
    searchBar.name = 2
    searchBar.value = ""
    rightContentCat2.style.display = "none"
    filtered()
    // console.log(cart);
    res1.innerText = type.innerText.trim()
    appLocate.style.display = "flex"
    appLocate.style.top = "180px"
  })
})

logoSnap.addEventListener("click", ()=>{
  content1.style.display = "block"
  content2.style.display = "none"
  content3.style.display = "none"
  botHeader.style.display = "flex"
  midContent.innerHTML = ""
  searchPlaceHolder("اسنپ فود")
  searchBar.name = 1
  searchBar.value = ""
  searchModal.style.display = "none"
  search()
  appLocate.style.display = "none"
  res1.innerText = ""
  pro1.innerText = ""
  typedItems = arr
  locat = 0
})

pageOneCategories.forEach((pC)=>{
  pC.addEventListener("click", ()=>{
    locat = 1
    // console.log(pC.innerText);
    leftContent.innerHTML = ""
    rightContentCat.innerHTML = ""
    midContent.innerHTML = ""
    chosenType = "رستوران"
    selectedCat = pC.innerText.trim()
    findTypedItems("رستوران")
    filteredItems = typedItems
    // createItemsType(typedItems)
    findItemsCat("رستوران")
    // findItemsSecondCat()
    findItemsProductsCatSelected()
    createItemsProductsCatSelected(pC.innerText.trim())
    content1.style.display = "none"
    content2.style.display = "block"
    botHeader.style.display = "none"
    rightContentCat.style.display = "block"
    // findItemsProducts()
    if (pC.innerText.trim() != "دریایی" && pC.innerText.trim() != "سالاد" && pC.innerText.trim() != "بین الملل") {
      createSecondCatArray(pC.innerText.trim())
      // console.log(1);
    }
    appLocate.style.display = "flex"
    appLocate.style.top = "180px"
    res1.innerText = "رستوران"
    if (pC.innerText.trim() == "پیتزا" || pC.innerText.trim() == "ساندویچ" || pC.innerText.trim() == "سوخاری" ||
     pC.innerText.trim() == "برگر" || pC.innerText.trim() == "پاستا") {
      pro1.innerText = "فست فود"
      findItemsProductsMoreCatSelected("فست فود")
      catContent = 2
      // console.log(1);
    }else if(pC.innerText.trim() == "گیلانی"){
      pro1.innerText = "ایرانی"
      findItemsProductsMoreCatSelected("ایرانی")
      catContent = 2
    }else {
      pro1.innerText = pC.innerText.trim()
    }
    // console.log(filteredItems);
  })
})

modalBg.addEventListener("click", ()=>{
  const modals = document.querySelectorAll(".modal")
  modals.forEach((m)=>{
    m.style.display = "none"
  })
  receiptModal.style.left = "-70%"
  receiptModal.style.visibility = "hidden"
  if(searchBar.value.trim() ==""){
    fakeSearchBoxValue.innerText = "جست‌وجو در اسنپ فود"
  }else{
    fakeSearchBoxValue.innerText = searchBar.value
  }
})

modalBg2.addEventListener("click", ()=>{
  moreReceiptModal.style.display = "none"
  modalBg2.style.display = "none"
})

workTimeCheckBox.addEventListener("change", ()=>{
  if(workDayFlag){
    weakDay.style.height = "70px"
    weakDay.style.opacity = 1
    weakDay.style.visibility = "visible"
    workDayFlag = false
  }else{
    weakDay.style.height = "0px"
    weakDay.style.opacity = 0
    weakDay.style.visibility = "hidden"
    workDayFlag = true
  }
  
})

snapBtn.addEventListener("click", ()=>{
  logoSnap.click()
})

resBtn.addEventListener("click", ()=>{
  if(!chosenType){
    rightContentCat.innerHTML = ""
    chosenType = res1.innerText
    searchPlaceHolder(res1.innerText)
    findTypedItems(res1.innerText)
    filteredItems = typedItems
    selectedCat = "همه دسته‌بندی‌ها"
    createItemsType(typedItems)
    findItemsCat(res1.innerText)
    findItemsProductsCatSelected()
    rightContentCat.style.display = "block"
    rightContentCat2.style.display = "none"
    filtered()
  }else{
    // console.log(catContent);
    if(catContent == 2){
      // createSelectedMoreCatItems("ایرانی")
      rightContentCat.style.display = "flex"
      rightContentCat2.style.display = "none"
      selectedCat = "همه دسته‌بندی‌ها"
      filtered()
      pro1.innerText = ""
      catContent = 1

    }else{
      selectedCat = "همه دسته‌بندی‌ها"
      filtered()
    }
  }
    pro1.innerText = "" 
    appLocate.style.top = "180px"
    content2.style.display = "block"
    content3.style.display = "none"
    searchBar.value = ""
    searchBar.name = 2
})














