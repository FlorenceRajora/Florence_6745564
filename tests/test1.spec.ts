import {test} from "@playwright/test"

// test("title",()=>{
//     console.log("hii");

    
// })
// test("title2",()=>{
//     console.log("hii");
//     //goto
    
// })
// test("title3",()=>{
//     console.log("hii");
    
    
// })

// test("title",async({page})=>{
//     //goto
//     await page.goto("https://www.amazon.in/")
//     await page.locator('input#twotabsearchtextbox').fill("shoes")

// })

test("title",async({ browser ,browserName })=>{
    
   let context = await browser.newContext()
    let page = await context.newPage()
    let page2 = await context.newPage()

    //goto
    await page.goto("https://www.amazon.in/")
    await page.locator('input#twotabsearchtextbox').fill("shoes")
    console.log(browserName);
    await page.pause()
    await page2.goto("https://www.flipkart.com/")  
    await page2.locator('fdprocessedid').fill('blusher')  
})


//fixture- it is a set of code which is reusable

/**
 * page
 * browser
 * browser name
 * context
 * request-->API
 */