/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */export const props = {
    mapId: {
        type: String,
        default: () => {
            return 'map'
        }
    },
    mapUrl: {
        type: String,
        default: 'http://{s}.tile.osm.org/{z}/{x}/{y}.png'
    },
    // 范围的数据
    scopGridArr: {
        type: [Array, Object],
        default: () => {
            return {}
        }
    },
    // 当前网格的信息
    currentGrig: {
        type: Object,
        default: () => {
            return {}
        }
    },
    // 是否允许编辑
    allowEdit: {
        type: Boolean,
        default: () => {
            return false
        }
    },
    // pm 绘制工具的选项
    pmProps: {
        type: Object,
        default: () => {
            return {
                position: 'topleft', // toolbar position, options are 'topleft', 'topright', 'bottomleft', 'bottomright'
                drawMarker: false, // adds button to draw markers
                drawPolyline: true, // adds button to draw a polyline
                drawRectangle: true, // adds button to draw a rectangle
                drawPolygon: true, // adds button to draw a polygon
                drawCircle: true, // adds button to draw a cricle
                cutPolygon: true, // adds button to cut a hole in a polygon
                editMode: true, // adds button to toggle edit mode for all layers
                removalMode: true // adds a button to remove layers
            }
        }
    }
}
