const { Given, When, Then } = require('@cucumber/cucumber')
const { expect } = require('@playwright/test')
const { BooksPage } = require('../pages/BooksPage')


Given('I am on the site Books to Scrape',{timeout:5000}, async function () {
    const url = 'https://books.toscrape.com/index.html' ;
    const homePageTitle = this.page.getByRole('link', { name: 'Books to Scrape' });
    this.bookspage = new BooksPage(this.page);
    await this.bookspage.navigate(url);
    await expect(homePageTitle).toBeVisible({timeout:5000});
    
})

When('I click on the Mystery category',{timeout:10000}, async function () {
  await this.bookspage.clickOnCategory()  ;
  
})

Then('The category books listing page is displayed',{timeout:10000}, async function () {
  const categoryTitle = this.page.getByRole('heading', { name: 'Mystery' }).first();
  await expect(categoryTitle).toBeVisible();
  //await this.page.screenshot({ path: 'screenshots/results.png' });

  
})
;

Then('I get all books title and price from the page',{timeout:10000}, async function () {
  this.bookspage = new BooksPage(this.page);
  await this.bookspage.getAllBooks()
  
  
});


Then('I find the book with the lowest price',{timeout:10000}, async function () {
  await this.bookspage.findCheapestBook()
  
});

When('I click on the book with the lowest price', {timeout:10000}, async function () {
    await this.bookspage.clickOnCheapestBook()
    await this.page.screenshot({ path: 'screenshots/results.png' });
})


Then('The book detail page is displayed',{timeout:10000}, async function () {
    await this.bookspage.cheapestBookPage()
  
});

Then('I extract the title the price and the rating',{timeout:10000}, async function () {
    await this.bookspage.extractBookDetails()
  
});

Then('I save the data in JSON and Excel',{timeout:10000}, async function () {
    
 await this.bookspage.savedataBook()
});


