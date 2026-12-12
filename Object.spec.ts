export {}
import {test, expect} from "@playwright/test"
test ("login page2", async ({ page })=> {
await page.goto ("https://playground.bondaracademy.com/pages/iot-dashboard");

const Forms = page.getByText ("Forms")
const Formlatouts = page.getByText ("Form Layouts")
const Email = page.locator("#inputEmail1")
const Password = page.locator("#inputPassword2")
const signin = page.getByRole("button", {name :"Sign in"}).first()
const option1 = page.getByText("Option 1")
const option2 = page.getByText("Option 2")

await Forms.click()
await Formlatouts.click()
await page.waitForTimeout(3000)
await Email. fill("hahh.gmail.com")
await Password. fill ("XXXXXXX")
await option1.click()
})