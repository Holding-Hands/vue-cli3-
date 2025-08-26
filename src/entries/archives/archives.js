/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
/**
 * 档案基础信息
 */
export class BaseArchives {
    constructor (options = { id: '', watershedName: '', watershedCode: '', region: '', parentWatershed: '' }) {
        this.id = options.id
        this.watershedName = options.watershedName
        this.watershedCode = options.watershedCode
        this.region = options.region
        this.parentWatershed = options.parentWatershed
    }
}

/**
 * 河流档案
 */
export class RiverBaseArchives extends BaseArchives {
    constructor (props, options = { endPosition: [], leftNumber: '', areaNum: '', drySeasonNum: '', runoff: '', rightNumber: '', startPosition: [], length: '', areaRelation: '', passingArea: [], avgWidth: '', mainFunction: '', riverClass: '', endPoint: '', startingPoint: '' }) {
        super(props)
        this.endPosition = options.endPosition
        this.startPosition = options.startPosition
        this.length = options.length
        this.areaRelation = options.areaRelation
        this.leftNumber = options.leftNumber
        this.rightNumber = options.rightNumber
        this.runoff = options.runoff
        this.drySeasonNum = options.drySeasonNum
        this.areaNum = options.areaNum
        // 流经镇街
        this.passingArea = options.passingArea
        // 平均宽度
        this.avgWidth = options.avgWidth
        // 主要功能
        this.mainFunction = options.mainFunction
        // 河道等级
        this.riverClass = options.riverClass
        // 起点位置
        this.startingPoint = options.startingPoint
        // 讫点位置
        this.endPoint = options.endPoint
    }
}

/**
 * 水库档案
 */
export class ReservoirBaseArchives extends BaseArchives {
    constructor (props, options = { position: [], address: '', reservoirStatus: '', littleFlow: '', adjustWay: '', dieCapacity: '', dieHeight: '', buildCapacity: '', normalHeight: '', verifyHeight: '', sumCapacity: '', desginHeight: '', dispatchCapacity: '', pondingAreaNumber: '', isKeyReservoir: 0 }) {
        super(props)
        this.position = options.position
        this.address = options.address
        this.sumCapacity = options.sumCapacity // 库容
        this.pondingAreaNumber = options.pondingAreaNumber // 积水面积
        this.dispatchCapacity = options.dispatchCapacity // 调洪库容
        this.desginHeight = options.desginHeight // 设计水位
        this.verifyHeight = options.verifyHeight // 校验水位
        this.normalHeight = options.normalHeight // 正常库容
        this.buildCapacity = options.buildCapacity // 兴建库容
        this.dieCapacity = options.dieCapacity // 死库容
        this.dieHeight = options.dieHeight // 死水位
        this.adjustWay = options.adjustWay // 调节方式
        this.littleFlow = options.littleFlow // 最小流量
        this.isKeyReservoir = options.isKeyReservoir // 重点水库
        this.reservoirStatus = options.reservoirStatus // 现状
    }
}

/**
 * 湖泊档案
 */
export class LakeArchivesBaseArchives extends BaseArchives{
    constructor (props, options = { inoutRiver: [], hasArea: [], centerPosition: [], lakeAreaSum: '', waterDeep: '', acrossArea: 0 }){
        super(props)
        this.centerPosition = options.centerPosition // 中心位置
        this.lakeAreaSum = options.lakeAreaSum // 湖泊总面积
        this.waterDeep = options.waterDeep // 湖泊深度
        this.acrossArea = options.acrossArea
        this.inoutRiver = options.inoutRiver
        this.hasArea = options.hasArea
    }
}

/**
 * 转换河流档案
 * @param river
 * @return {{watershedId: *}}
 */
export const transformRiver = (river) => {
    return {
        watershedId: river,
        startPointLongitude: river.position[0],
        startPointLatitude: river.position[1]
    }
}
