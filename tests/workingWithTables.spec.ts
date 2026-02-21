import { test, expect, Locator } from "@playwright/test";

test('Working with tables', async ({page}) => {

    await page.goto('https://unitrips.org/idiomas-y-monedas-de-europa/');
    
    for (let i= 0; i <= 1 ; i++){
        for (let j = 1; j < 3 ; j--){
            const table = await page.locator('xpath=/html/body/div[1]/div[3]/div/main/div/section/div/div/div/div/div/div/div/table/tbody/tr[\'j\']/td[\'i\']').allInnerTexts();
            console.log(table);
        }
        
    }
})

test('New test, working with tables', async ({page}) =>{

    await page.goto('https://historiaybiografias.com/paises_mundo/');

    const tableByRole = await page.getByRole('table').filter({ hasText: 'PaísCapitalGobernanteMonedaIdiomaAfganistánKabulHamid Karzai*AfganiAfgano' });
    const rows = await tableByRole.locator('xpath=.//tr').all();

    const countries:Country[] = [];

    for (let row of rows){
        let country:Country = {
            name: await row.locator('//td[1]').first().innerText(),
            capital: await row.locator('//td[2]').first().innerText(),
            president: await row.locator('//td[3]').first().innerText(),
            currency: await row.locator('//td[4]').first().innerText(),
            language: await row.locator('//td[5]').first().innerText()
        }
        countries.push(country);
    }
    
    console.log(countries);
})


interface Country {
    
    name: string
    capital: string
    president: string
    currency: string
    language: string
}