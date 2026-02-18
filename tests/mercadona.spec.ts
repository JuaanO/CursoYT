import { test, expect } from '@playwright/test';

test('Prueba de Mercadoma', async ({ page }) => {

  await page.goto('https://www.mercadona.es/');
  await page.getByRole('banner').getByRole('textbox', { name: 'Código postal' }).fill('28004');
  await page.getByRole('banner').getByRole('button', {name: 'ENTRAR'}).click();

  await expect(page.locator('xpath=//p[contains(.,"Identifícate y añade")]')).toBeVisible();

  await page.getByRole('banner').locator('xpath=//*[@id=\'search\']').fill('Arroz');
  await page.keyboard.press('Enter');
  
  await expect(page.locator('//h4[contains(text(), \'Arroz largo Hacendado\')]')).toBeVisible();

  const titles = await page.locator('//h4[contains(.,\'Arroz\')]').allInnerTexts();

  console.log('The total number of products is: ', titles.length);

  //await page.pause();
  for (let title of titles){
    console.log(title);
  }
  
})