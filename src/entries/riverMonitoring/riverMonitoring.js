
export class RiverMonitoring {
    constructor (options = { name: '', code: '', region: '', watershed: '',positionDesc: '', position: [], compeleteFlag: 1,  inoutRiver: [], controlLevel: '', waterTarget: '', monitorFlag: 1, accessCode: '', yearLevel: '', waterLevel: '',sectionProperties: '', sectionType: '001', stationType: '', upstreamSectionId: '', monitorUnit: '', borderSituation: '', crossFlag: 0, protectionPerson: '', protectionIphone: '' , sectionIndex: '', crossType: '',eutrophicationFlag: 0, watecapacityFlag: 0 }) {
        this.name = options.name // 名称 
        this.code = options.code  // code
        this.position = options.position // 经纬度  
        this.positionDesc = options.positionDesc // 位置
        this.region = options.region
        this.watershed = options.watershed
        this.compeleteFlag = options.compeleteFlag   // 是否参与计算
        this.inoutRiver = options.inoutRiver  // 
        this.controlLevel = options.controlLevel // 查询确认控制级别查询类型
        this.waterTarget = options.waterTarget  // 水质目标
        this.monitorFlag = options.monitorFlag   // 监测方式
        this.accessCode = options.accessCode   // 接入码
        this.yearLevel = options.yearLevel   // 年度级别
        this.waterLevel = options.waterLevel   // 水质级别
        this.sectionProperties = options.sectionProperties  // 监测点属性
        this.sectionType = options.sectionType   // 水体类型
        this.stationType = options.stationType   // 站点类型
        this.upstreamSectionId = options.upstreamSectionId  // 上游监测点
        this.monitorUnit = options.monitorUnit   // 监测单位
        this.borderSituation = options.borderSituation  //交界情况：
        this.crossFlag = options.crossFlag  // 出入镜考核点
        this.protectionPerson = options.protectionPerson // 环保负责人
        this.protectionIphone = options.protectionIphone // 环保负责人电话
        this.sectionIndex = options.sectionIndex   // 监测点序号
        this.crossType = options.crossType  // 出入境类型
        this.eutrophicationFlag = options.eutrophicationFlag  // 是否参与富营养化评价
        this.watecapacityFlag = options.watecapacityFlag  // 是否参与水环境承载力评价

    }
}
