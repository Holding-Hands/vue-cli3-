
export class PumpingStation {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [],projectScale: '',installedFlow: '',totalInstalledPower: '',remarks: '' }) {
        this.name = options.name // 排口名称
        this.code = options.code  // 排口code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.projectScale = options.projectScale    // 工程规模
        this.installedFlow = options.installedFlow    // 装机流量
        this.totalInstalledPower = options.totalInstalledPower   // 总装机功率 
        this.remarks = options.remarks   // 备注
    }
}
