
export class PortTerminal {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [],lakeLen: '',  remarks: '' }) {
        this.name = options.name // 排口名称
        this.code = options.code  // 排口code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.lakeLen = options.lakeLen    //  沿河/湖长度
        this.remarks = options.remarks   // 备注
    }
}
