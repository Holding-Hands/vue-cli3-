/**
 * 地图绘制配置
 */
export const pmPaintConfig = {
    snappable: true,
    snapDistance: 20,
    allowSelfIntersection: true,
    templineStyle: {
        color: 'red'
    },
    hintlineStyle: {
        color: 'red',
        dashArray: [5, 5]
    },
    cursorMarker: false,
    finishOnDoubleClick: false,
    finishOn: 'contextmenu',
    markerStyle: {
        opacity: 0.5,
        draggable: true
    }
}
/**
 * 地图编辑模式
 */
export const pmEditConfig = {
    snappable: true,
    snapDistance: 20,
    allowSelfIntersection: true,
    templineStyle: {
        color: 'red'
    },
    hintlineStyle: {
        color: 'red',
        dashArray: [5, 5]
    },
    cursorMarker: false,
    finishOnDoubleClick: false,
    finishOn: 'contextmenu',
    markerStyle: {
        opacity: 0.5,
        draggable: true
    }
}
/**
 * 地图渲染格式(层级显示)
 */
export const styleConfig = {
    color: "#00f",
    weight: 1.5,
    opacity: 0.6
}
/**
 * 网格边界的样式（网格显示）
 */
export const styleTreeConfig = {
    color: "#03ff19",
    weight: 1.5,
    opacity: 0.8
}
