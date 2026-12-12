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
await option2.click()

})

test ("login page3", async ({ page })=> {
await page.goto ("https://playground.bondaracademy.com/pages/iot-dashboard");

const tablebyrow = page.getByText("Tables & Data")
const tablebysvalue = page.getByText("Smart Table")
const emailaddress = page.locator(".ng-star-inserted")
const markedit = page.locator(".nb-edit")
const  Age = page.getByPlaceholder("Age")
const checkma = page.locator(".nb-checkmark")
const verifythevalue = page.locator(".ng-star-inserted")


await tablebyrow.click()
await tablebysvalue.click()
await markedit.click()
await Age.fill(67)
await checkma.click()
await expect (emailaddress.locator("td").last()).toHaveText("67")
await page.waitForTimeout(3000)
})

test.only ("dropdown", async ({ page })=> {
await page.goto ("https://playground.bondaracademy.com/pages/iot-dashboard");

await page.getByText('Modal & Overlays').click()
await page.getByText('Toastr').click()
const select= page.locator('nb-select').nth(1)
await select.click()
await page.locator('nb-option').getByText('bottom-start').click()
await page.waitForTimeout(3000)

})

//native dropdown

const type =page.locator('Select')
await type.selectbyOption({label:'info'})
await expect(type.locator('option:checked').toHaveText('info'))
await page.waitForTimeout(3000)

//checkbox

test.only ("dropdown", async ({ page })=> {
await page.goto ("https://playground.bondaracademy.com/pages/iot-dashboard");

await page.getByText('Modal & Overlays').click()
await page.getByText('Toastr').click()

await page.



)}

//page.on('dialog',dialog=>dialog.dismiss())
//page.on('dialog', dialog =>diaa)