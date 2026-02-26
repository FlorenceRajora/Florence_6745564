import {test} from "@playwright/test"

test("browser controls", async({page})=>{
    let size = await page.viewportSize()
    console.log(size);
    await page.setViewportSize({width:500,height:500})
    console.log(await page.viewportSize());
    
})