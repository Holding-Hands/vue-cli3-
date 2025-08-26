<template lang="pug">
    div(:id="mapId" class='map-container' :style="{width: '100%',height: `${mapHeight}px`}")
</template>

<script type="text/ecmascript-6">
import { props } from "./props"
import { pmPaintConfig, pmEditConfig, styleConfig, styleTreeConfig } from "./config"
export default {
    name: "FpiMap",
    props: props,
    data () {
        return {
            N: '', // 纬度(显示值)
            E: '', // 经度(显示值)
            N1: 0, // 纬度temp  数值
            E1: 0, // 经度temp  数值
            N2: '', // 鼠标滑动值
            E2: '', // 鼠标滑动值
            map: null, // 地图 对象
            marker: null,
            lines: null, // 绘制线
            tempLines: null,
            layer: null, // 当前编辑的多边形
            mapHeight: 300,
            gridScope: [], // 区域的坐标数据（所有）
            tempDrawGridArr: null, // 当前绘制的范围的数据
            currentDrawGridObj: {}, // 当前的范围信息
            allowEditMap: false,
            polygonList: [], // 区域的地图集合
            drawOptions: pmPaintConfig,
            pmEditOptions: pmEditConfig,
            styleConfig: styleConfig,
            styleTreeConfig: styleTreeConfig,
            currentGeoData: null, // 当前区划的geo数据
            // layer
            layerGeo: {
                level: null,
                grid: null
            },
            currentGridGeoData: null, // 当前点击的区域
            drawArea: null
        }
    },
    watch: {
        scopGridArr: {
            handler (val) {
                this.gridScope = val
                this.initDrawScope(val)
            },
            deep: true
        },
        // 点击左侧导航树的节点
        currentGrig: {
            handler (val) {
                this.currentDrawGridObj = val
                this.markGrid(val)
            },
            immediate: true,
            deep: true
        },
        allowEdit: {
            handler (val) {
                this.allowEditMap = val
                if (val) {
                    this.pmStartPaintMode()
                } else {
                    this.pmEndPaintMode()
                }
            },
            immediate: true
        }
    },
    mounted () {
        this.initMap()
    },
    created () {
        this.mapHeight = this.calculateMapHeight()
    },
    methods: {
        /**
         * 地图的初始化
         * @returns {void}
         */
        initMap (){
            const that = this
            this.$nextTick(() => {
                if (!this.map) {
                    // debugger
                    this.map = L.map(this.mapId, {
                        crs: L.CRS.EPSG3857,
                        center: [30, 120],
                        maxZoom: 18,
                        minZoom: 5,
                        maxBounds: L.latLngBounds(L.latLng(4, 73), L.latLng(54, 135)),
                        zoom: 14
                    })
                    L.tileLayer.wms(this.mapUrl, {
                        LAYERS: "全国县@全国县",
                        TRANSPARENT: true,
                        format: 'image/png'
                    }).addTo(this.map)

                    // 初始化时如果有点位值，设置点位
                    if (this.N1 && this.E1) {
                        this.setMarker()
                        this.map.setView([this.N1, this.E1])
                    }
                    this.map.on('pm:create', function (e) {
                        e.shape // the name of the shape being drawn (i.e. 'Circle')
                        that.drawArea = e.layer // the leaflet layer created
                        that.currentGeoData = that.createGeoJson()
                        that.finishDrawScope()
                    })
                    //  this.map.on('pm:create', function(e) {
                    //      e.shape; // the name of the shape being drawn (i.e. 'Circle')
                    //      that.drawArea = e.layer; // the leaflet layer created
                    //      console.log(e)
                    //  });
                } else {
                    if (this.N1 && this.E1) {
                        this.setMarker()
                        this.map.setView([this.N1, this.E1])
                    }
                }
                this.map.pm.addControls(this.pmProps)
            })
        },
        /**
         * 初始化的事件绑定
         */
        initEvent () {
            if (this.allowEdit) {
                this.map.on('click', this.clickGridScope) // 点击地图
                this.map.on('dblclick', this.onDoubleClick)
                this.map.on('mousemove', this.onMove)// 双击地图
            } else {
                try {
                    this.map.off('click', this.clickGridScope) // 点击地图
                    this.map.off('dblclick', this.onDoubleClick)
                    this.map.off('mousemove', this.onMove)// 双击地图
                } catch (e){
                    return true
                }
            }
        },
        /**
         * 绘制地图标记
         */
        setMarker () {
            if (!this.marker) {
                this.marker = L.marker([this.N1, this.E1], {
                    icon: new L.icon({
                        iconUrl: 'https://miao.su/images/2018/04/03/icon5e1d9.png',
                        iconAnchor: [16, 32]
                    })
                })
                this.map.addLayer(this.marker)
            } else {
                this.marker.setLatLng([this.N1, this.E1])
                this.map.addLayer(this.marker)
            }
        },
        /**
         * 点击开始绘制
         * @param e {Object} 当前的区域的区域
         * @returns {void}
         */
        clickGridScope (e){
            this.tempDrawGridArr.push([e.latlng.lat, e.latlng.lng])
            if (this.layer) this.layer.remove()
            this.lines.addLatLng(e.latlng)
            this.map.addLayer(this.tempLines)
            this.map.addLayer(this.lines)
            // this.map.addLayer(L.circle(e.latlng,{color:'#ff0000',fillColor:'ff0000',fillOpacity:1}))
        },
        /**
         * 移动
         * @param e {Object} 信息
         * @returns {void}
         */
        onMove (e) {
            const tempDrawGridArr = this.tempDrawGridArr
            if (tempDrawGridArr.length > 0) {
                const ls = [tempDrawGridArr[tempDrawGridArr.length - 1], [e.latlng.lat, e.latlng.lng], tempDrawGridArr[0]]
                this.tempLines.setLatLngs(ls)
            }
        },
        /**
         * 双击完成
         * @param e {Object} 信息
         * @returns {void}
         */
        onDoubleClick (e) {
            this.layer = L.polygon(this.tempDrawGridArr).addTo(this.map)
            this.lines.remove()
            this.tempLines.remove()
            this.lines = new L.polyline([])
            this.finishDrawScope()
            this.tempDrawGridArr = []
        },
        /**
         * 计算地图高度
         * @returns {void}
         */
        calculateMapHeight () {
            return document.documentElement.clientHeight - 96
        },
        /**
         * 完成绘制
         * @returns {$emit}
         * @returns {tempDrawGridArr: 绘制的数组，currentDrawGridObj： 网格信息. type: EDIT | ADD }
         */
        finishDrawScope () {
            let type = 'ADD'
            const temp = JSON.parse(JSON.stringify(this.currentGeoData))
            const len = temp.features.length
            this.currentGeoData.features.forEach((item) => {
                if (item.properties.id && item.properties.id == this.currentDrawGridObj.id) {
                    const arr = []
                    type = 'UPDATE'
                    arr.push(this.currentGeoData.features[len - 1])
                    temp.features = arr
                }
            })
            const location = this.getPolygonAreaCenter(temp.features[0].geometry.coordinates)
            this.$emit('finishDraw', temp, this.currentDrawGridObj, type, location)
            // this.drawArea = null
        },
        /**
         * 加载图层
         * @params data {} 图层geoJSON 数据
         * @params clear {flag: true | false, category: String }
         * @params style {Object} 加载图层的样式
         */
        loadLayer (data, clear, style) {
            const that = this
            const layerKeys = Object.keys(this.layerGeo)
            for (let i = 0; i <= layerKeys.length; i++) {
                if (this.layerGeo[layerKeys[i]]) {
                    this.map.removeLayer(this.layerGeo[layerKeys[i]])
                    this.layerGeo[layerKeys[i]] = null
                }
            }
            if (that.drawArea) that.map.removeLayer(that.drawArea)
            that.drawArea = null
            try {
                // 加载图层的数据
                const gridGeoJson = L.geoJSON(data, {
                    style: style
                }).addTo(this.map)
                this.layerGeo[clear.category] = gridGeoJson
                gridGeoJson.on('click', function (e){
                    that.pmClickGrid(e)
                })
                const location = that.getPolygonAreaCenter(data.features[0].geometry.coordinates)
                if (location.lng && location.lat) {
                    const arr = [Number(location.lng), Number(location.lat)]
                    that.map.setView(arr)
                }
            } catch (e) {
                return true
            }
        },
        /**
         * 初始化地图图层
         * @params val {Object} {type,  data}
         */
        initDrawScope (val) {
            const style = val.type == 'level' ? styleConfig : styleTreeConfig
            const isClear = val.type == 'level' ? true : true
            this.loadLayer(val.data, { flag: true, category: val.type }, style)
        },
        /**
         * 双击网格的范围
         * @param e grid的信息
         * @returns {void}
         */
        onDoubleClickGrid (e) {
            console.log(e)
        },
        /**
         * 开启地图的绘制模式
         */
        pmStartPaintMode () {
            const that = this
            this.map && this.map.pm.enableDraw('Polygon', this.drawOptions)
        },
        /**
         * 关闭地图的绘制模式
         */
        pmEndPaintMode () {
            this.map && this.map.pm.disableDraw('Polygon')
        },
        /**
         * 转换geo数据
         * @returns {*}
         */
        createGeoJson () {
            const layerArray = new Array()
            this.map.eachLayer(function (layer) {
                if (layer.pm != 'undefined' && layer.pm != null && layer.pm != '') {
                    if (layer.pm._enabled == false && layer.pm.options.draggable == true) {
                        layerArray.push(layer)
                    }
                }
            })
            const geojson = L.layerGroup(layerArray).toGeoJSON()
            for (let n = 0; n < geojson.features.length; n++) {
                const nowJson = JSON.stringify(geojson.features[n])
                for (var m = n + 1; m < geojson.features.length; m++) {
                    const nextJson = JSON.stringify(geojson.features[m])
                    if (nowJson == nextJson) {
                        geojson.features.splice(n, 1)
                    }
                }
            }
            return geojson
        },
        /**
         * 点击网格
         */
        pmClickGrid (e) {
            console.log(e)
            // 点击网格的信息（坐标数组(geometry.coordinates)， 名称（properties.name） ， id(properties.id)）
            this.currentGridGeoData = e.layer.feature
            if (this.scopGridArr.type == 'grid') {
                //  e.layer.setStyle({ "color": "red",});
            }
        },
        /**
         * 标记网格
         * @param val
         */
        markGrid (val) {
            console.log(this.scopGridArr)
        },
        /**
         * 计算多边形的中心坐标点
         */
        getPolygonAreaCenter (data) {
            const points = data[0]
            const Area = function (p0, p1, p2) {
                let area = 0.0
                area = p0[1] * p1[0] + p1[1] * p2[0] + p2[1] * p0[0] - p1[1] * p0[0] - p2[1] * p1[0] - p0[1] * p2[0]
                return area / 2
            }
            const xy = {}
            let sum_x = 0
            let sum_y = 0
            let sum_area = 0
            let p1 = points[1]
            let p2 = []; let area = 0.0
            for (let i = 2; i < points.length; i++) {
                p2 = points[i]
                area = Area(points[0], p1, p2)
                sum_area += area
                sum_x += (points[0][1] + p1[1] + p2[1]) * area
                sum_y += (points[0][0] + p1[0] + p2[0]) * area
                p1 = p2
            }
            const xx = sum_x / sum_area / 3
            const yy = sum_y / sum_area / 3
            xy.lat = yy.toFixed(5)
            xy.lng = xx.toFixed(5)
            return xy
        }
    }
}
</script>

<style lang="stylus" scoped>
</style>
