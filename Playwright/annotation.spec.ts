import { test } from "@playwright/test";

//Annotations

//We are adding some extra information to our code, which is called annotation. 
//We can add some extra information to our test, which is called annotation.

/**
 * Skip
 * only
 * fixme
 * fail 
 * describe
 * slow
 * settimeout
 */

test("test1", async () => {
    console.log("Test1");

});
test("test2", async () => { console.log("Test2"); });
test("test3", async () => { console.log("Test3"); });
test("test4", async () => { console.log("Test4"); });
test("test5", async () => { console.log("Test5"); });


