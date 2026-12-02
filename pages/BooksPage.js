const {BasePage} = require('./BasePage')
const { expect } = require('@playwright/test')
const {saveToExcel}= require('../utils/excel');
const fs = require('fs');

class BooksPage extends BasePage {

    constructor(page){
        super(page)
    }

  async clickOnCategory(){
    await this.page.getByText('Mystery').click()
  };
  
  async getAllBooks(){
    const books = await this.page.locator('article.product_pod').all()
    this.booksList = []

    for (const book of books) {
     const title = await book.locator('h3 a').getAttribute('title')
     const price = await book.locator('.price_color').innerText();
     this.booksList.push({title, price})

    }
      //console.log(this.booksList)
  };

  async findCheapestBook(){

    const books = this.booksList
    this.cheapestBook = books.reduce((min, book) => {
        const bookPrice = parseFloat(book.price.replace('£', ''))
        const minPrice = parseFloat(min.price.replace('£', ''))
        return bookPrice < minPrice ? book : min
    })
    //console.log(this.cheapestBook)

  };

   async clickOnCheapestBook(){
    const cheapestBookTitle = this.cheapestBook.title 
    await this.page.getByRole('link',{name:cheapestBookTitle}).click()
   };
  
   async cheapestBookPage(){ 
    const cheapestBookPageTitle = this.page.getByRole('heading', { name:this.cheapestBook.title})
    await expect(cheapestBookPageTitle).toBeVisible({timeout:5000})

   };

   async extractBookDetails(){
    const product = this.page.locator('div.product_main')

    const producttitle =  await product.locator('h1').innerText()
    const productPrice = await product.locator('.price_color').innerText()
    const productRating = await product.locator('.star-rating').getAttribute('class')

    this.livre  = {
     producttitle,
     productPrice ,
     productRating
    }
    console.log(this.livre)
   };

   async savedataBook(){
    
    saveToExcel(this.livre)

    fs.mkdirSync('./data', { recursive: true }); 

    fs.writeFileSync(
    './data/book-details.json',
    JSON.stringify(this.livre,null,2)
     );
   }
}

module.exports = {BooksPage}