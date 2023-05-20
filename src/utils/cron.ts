import { HomeScreenService } from "../services/homeScreenService";

const homeScreenService = new HomeScreenService()
const Cron = require('cron').CronJob;
const job = new Cron('50 59 23 * * *', async () => {
    // console.log(await homeScreenService.cronDailyCheckin())
})
