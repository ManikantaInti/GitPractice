import {expect} from '@playwright/test'
class DownloadInvoice
{
    constructor(page)
    {
      this.page=page;
      this.DownloadInvoiceLink=page.getByText("Download Invoice");
      this.ContinueButton=page.getByText("Continue");

    }
    async Invoice()
    {
    const downloadPromise = this.page.waitForEvent('download');
    await this.DownloadInvoiceLink.click();
    //await expect(this.DownloadInvoiceLink).toBeDisabled();
    const download = await downloadPromise;
    await this.ContinueButton.click();
    await expect(download).toBeTruthy();

    }
}
module.exports={DownloadInvoice};
