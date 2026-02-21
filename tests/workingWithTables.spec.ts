import { test, expect, Locator } from "@playwright/test";

test('Working with tables', async ({page}) => {

    //await page.goto('https://datosmacro.expansion.com/demografia/migracion/remesas')
    
    await page.goto('https://unitrips.org/idiomas-y-monedas-de-europa/');
    //const tableComplex = page.locator('xpath=//*[@id="mw-content-text"]').allInnerTexts();
    //const table = await page.getByRole('table', {name: 'Hispanohablantes donde el español no es idioma oficial'}).allTextContents();
    //const table = await page.locator('xpath=//*[@id="tb1"]/tbody');
    //const row = await table.locator('xpath=.//tr').all();

    // for (let line of row ){
    //     console.log(await line.allTextContents());
    // }

    // const row1 = row.at(0);
    // console.log(await row1?.textContent());
    
    const tableContainer = page.locator('xpath=//table[@width="694"]');

    const rows = await tableContainer.locator('xpath=.//tr').all();
    const colums = tableContainer.locator('xpath=.//td')

    const tableContainer2 = page.locator('xpath=//table[@width="694"]');

    const table = await page.locator('xpath=/html/body/div[1]/div[3]/div/main/div/section/div/div/div/div/div/div/div/table/tbody/tr[3]').allInnerTexts();

    //table.allInnerTexts();

//    console.log(await table);


    // for (let linea of table){
    //     console.log(await linea);
    // }
    
    for (let i= 0; i <= 1 ; i++){
        for (let j = 1; j < 3 ; j--){
            const table = await page.locator('xpath=/html/body/div[1]/div[3]/div/main/div/section/div/div/div/div/div/div/div/table/tbody/tr[\'j\']/td[\'i\']').allInnerTexts();
            console.log(table);
        }
        ///html/body/div[1]/div[3]/div/main/div/section/div/div/div/div/div/div/div/table/tbody/tr[\'i\']
        ///html/body/div[1]/div[3]/div/main/div/section/div/div/div/div/div/div/div/table/tbody/tr[\'j\']/td[\'i\']
    }

    // for (let row of rows){
    //     index  = 1 + index;
    //     console.log('Pais numero: ', index  , await row.allInnerTexts());
    // }

    const a1 = await rows.at(0)?.innerText();
    const a2 = await rows.at(1)?.innerText();
    const a3 = await rows.at(3)?.innerText();
    const a4 = await rows.at(4)?.innerText();
    
    // const q1 = await colums.at(0)?.innerText();
    // const q2 = await colums.at(1)?.innerText();
    // const q3 = await colums.at(2)?.innerText();
    // const q4 = await colums.at(3)?.innerText();

    const q5 = (await colums.all())


    
    // console.log(await a1, a2, a3, a4 + "\n");
    //console.log(q5);
    
    //console.log(await + "\n", q1, q2, q3, q4);
    
    // for (let colum of tableContainer2){
    // const prueba = colum.locator('[@width="184"]');
    //     console.log(await colum.allInnerTexts());
    // }

    // const countries:Country [] = [];

    // for (let colum of colums){
    //     let country:Country = {

    //         name: await colum.locator('[@width="184"]').innerText(),
    //         capital: await colum.locator('[@width="123"]').innerText(),
    //         currency: await colum.locator('[@width="201"]').innerText(),
    //         language: await colum.locator('[@width="186"]').innerText()
    //     }
    //     countries.push(country);
    // }


    // console.log(countries);
    
    // const country = await colums.at(0)?.textContent();
    // const capital = await colums.at(1)?.textContent();
    // const currency = await colums.at(2)?.textContent();
    // const language = await colums.at(3)?.textContent();

    //console.log(await headers?.textContent() , await country?.textContent(),await capital?.textContent(),await currency?.textContent(),await language?.textContent());


    //console.log(`1er campo: ${country} \n2do campo: ${capital} \n3er campo: ${currency} \n4to campo: ${language}`);
    
    // console.log(await country?.textContent());
    // console.log(await capital?.textContent());
    // console.log(await currency?.textContent());
    // console.log(await language?.textContent());


    
})

test('New test, working with tables', async ({page}) =>{

    await page.goto('https://historiaybiografias.com/paises_mundo/');

    const tableContainer = await page.locator('xpath=//table[@dir="ltr"][1]');
    const rows = await tableContainer.locator('xpath=.//tr').all();
    const cell = await tableContainer.locator('xpath=.//tbody/tr[1]/td[1]');

    const countryName = await tableContainer.locator('//td[1]').first().innerText();
    const countryCapital = await tableContainer.locator('//td[2]').first().innerText();
    const countryPresident = await tableContainer.locator('//td[3]').first().innerText();
    const countryCurrency = await tableContainer.locator('//td[4]').first().innerText();
    const countryLanguage = await tableContainer.locator('//td[5]').first().innerText();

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
    

    // const row1 = await rows.at(0);

    // console.log(await rows.at(0)?.innerText());
    
    // const rowcountryName = await row1?.locator('//td[1]').innerText();
    // const rowcountryCapital = await row1?.locator('//td[2]').innerText();
    // const rowcountryPresident = await row1?.locator('//td[3]').innerText();
    // const rowcountryCurrency = await row1?.locator('//td[4]').innerText();
    // const rowcountryLanguage = await row1?.locator('//td[5]').innerText();
    
    // console.log(countryName,countryCapital,countryPresident,countryCurrency,countryLanguage);
    // console.log(rowcountryName,rowcountryCapital,rowcountryPresident,rowcountryCurrency,rowcountryLanguage);
    
})


interface Country {

    name: string
    capital: string
    president: string
    currency: string
    language: string

}