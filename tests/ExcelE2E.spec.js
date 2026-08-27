const {test} = require('@playwright/test')
const ExcelJs = require('exceljs');

async function WriteExcelTest(filePath,text,replaceText,newPrice,change)
{
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const workSheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(workSheet,text)
    
    const cell = workSheet.getCell(output.row,output.col+change.cellC)
    console.log(cell.value);
    cell.value = newPrice;
    workbook.xlsx.writeFile(filePath); 
}

async function readExcel(workSheet,text)
{
    let output = {row:-1,col:-1};
   workSheet.eachRow((row,rowNumber)=>
    {
        row.eachCell((cell,colNumber)=>
        {
            if(cell.value === text)
            {
                output.row = rowNumber;
                output.col = colNumber
            }
        })
    })
    return output;
}



test('Excel end to end', async({page})=>
{
   await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
   //const downloadPromise = page.waitForEvent('download');
   //await page.locator('#downloadButton').click();
   //await page.pause();
   //await downloadPromise;
   WriteExcelTest('/Users/amansingh/downloads/download.xlsx','Mango','Aam',350,{rowC:0,cellC:2});
   await page.locator('#fileinput').click();
   await page.locator('#fileinput').setInputFiles('/Users/amansingh/downloads/download.xlsx');
   const row = page.locator('.rdt_TableRow');
   const count = await row.count();
   for(let i=0;i<count;i++)
   {
    if(await row.nth(i).locator('#cell-2-undefined div').textContent() == 'Mango')
    {
        console.log(await row.nth(i).locator('#cell-2-undefined div').textContent());
        (await row.nth(i).locator('#cell-4-undefined div').textContent() === '350')
        {
            console.log('passed');
        }
    }
   }
   
})