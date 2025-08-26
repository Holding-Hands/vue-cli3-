/**
组件说明： SelectLocation： 地图选择组件
接受参数见props
isInput： 是否需要输入框 默认true 包含两个input 一个icon

**/
<template lang="pug">
    .select-location
        el-form(class="select-location-con" v-show="isInput" :model="form" ref="selectLocation")
            el-form-item(class = "select-longitude" prop="E" :rules='rulesE')
                el-input(:placeholder="inputDisable ? '' : '请输入经度'" :disabled="(inputDisable || disable)" v-model="E" @change='inputChange')
            el-form-item(class="select-latitude" prop="N" :rules='rulesN')
                el-input(:placeholder="inputDisable ? '' : '请输入纬度'" :disabled="(inputDisable || disable)" v-model="N" @change='inputChange')
        i(class="zmdi zmdi-zmdi-pin el-icon-location map-icon " @click="openMapDialog" v-if="!disable")
        .selct-dialog
            el-dialog(size="mini" class="select-location-dialog" title="请在地图上单击选择坐标点" :visible.sync="dialogVisible" @close="closeMapSelect" width="600px")
                div(:id="mapId" class="map-box")
                    .mapTip
                        .text 经度：{{E1}}
                        .text 纬度：{{N1}}
                div(class="map-search")
                    el-input(v-model="searchQuery" placeholder="请输入关键词搜索"  @blur="getLocationQuery"  @keyup.enter.native="getLocationQuery" size="mini" suffix-icon="el-icon-search")
                span(slot="footer" class="dialog-footer")
                    el-button(@click="cancleFun" size="mini") 取 消
                    el-button(type="primary" @click="okFun" size="mini") 确 定
</template>

<script type="text/ecmascript-6">
import { map } from 'script/api'
import coordtransform from "coordtransform"
export default {
    name: "SelectLocation",
    props: {
        value: {
            type: Array
        },
        mapId: {
            type: String,
            default: 'map'
        },
        locationId: {
            type: String,
            default: '1'
        },
        name: {
            type: Array,
            default: () => ['经度', '维度']
        }, // 是否懒加载子节点，需与 load 方法结合使用
        mapType: {
            type: String,
            default: '2'
        }, // 默认选中的类型，1-度分秒(120°12′122″)；2-度(120.0.0)
        mapUrl: {
            type: String,
            default: 'http://{s}.tile.osm.org/{z}/{x}/{y}.png'
            // default: 'http://support.supermap.com.cn:8090/iserver/services/map-world/rest/maps/World'
        },
        isInput: {
            type: Boolean,
            default: function () {
                return true
            }
        },
        // 是否禁用
        disable: {
            type: Boolean,
            default: function () {
                return false
            }
        },
        // 是否禁用
        inputDisable: {
            type: Boolean,
            default: function () {
                return false
            }
        },
        isClear: {
            type: Boolean,
            default: function (){
                return false
            }
        },
        isRequired: {
            type: Boolean,
            default: function (){
                return false
            }
        }
    },
    data () {
        return {
            N: '', // 纬度(显示值)
            E: '', // 经度(显示值)
            N1: '', // 纬度temp  数值
            E1: '', // 经度temp  数值
            N2: '', // 鼠标滑动值
            E2: '', // 鼠标滑动值
            select: this.mapType, // 1-度分秒；2-度
            dialogVisible: false,
            map: null,
            marker: null,
            searchQuery: '',
            rulesE: [
                {
                    validator: (rule, value, callback, source, options) => {
                        if(this.isRequired) {
                            if (value == '' || value == null) {
                                callback(new Error('经度值不能为空'))
                            }
                        }
                        if (value == '' || value == null) {
                            callback()
                        }
                        let longrg = /^(\-|\+)?(((\d|[1-9]\d|1[0-7]\d|0{1,3})\.\d{0,6})|(\d|[1-9]\d|1[0-7]\d|0{1,3})|180\.0{0,6}|180)$/
                        if (!longrg.test(this.E) || Number(value) > 180 || Number(value) < 0) {
                            callback(new Error('请输入合法的经度值'))
                            // this.E = ''
                        } else {
                            callback()
                        }
                    },
                    trigger: "change"
                }
            ],
            rulesN: [
                {
                    validator: (rule, value, callback, source, options) => {
                        if(this.isRequired) {
                            if (value == '' || value == null) {
                                callback(new Error('维度值不能为空'))
                            }
                        }
                        if (value == '' || value == null) {
                            callback()
                        }
                        let latreg = /^(\-|\+)?([0-8]?\d{1}\.\d{0,6}|90\.0{0,6}|[0-8]?\d{1}|90)$/
                        if (!latreg.test(value) || Number(value) > 90 || Number(value) < 0){
                            callback(new Error('请输入合法的维度值'))
                            // this.N = ''
                        } else {
                            callback()
                        }
                    },
                    trigger: "change"
                }
            ]
        }
    },
    computed: {
        form: function () {
            // return { E: this.E ? Number(this.E).toFixed(6) : '', N: this.N ? Number(this.N).toFixed(6) : '' }
            return { E: this.E ? Number(this.E) : '', N: this.N ? Number(this.N) : '' }
        }
    },
    watch: {
        value: {
            handler (val) {
                if (val && val.length > 1) {
                    this.N = Number(val[0]) ? Number(val[0]) : null
                    this.E = Number(val[1]) ? Number(val[1]) : null
                    this.N1 = val[0] ? val[0] : null
                    this.E1 = val[1] ? val[1] : null
                    this.N2 = val[0] ? val[0] : null
                    this.E2 = val[1] ? val[1] : null
                    this.closeMapSelect()
                    this.setMarker()
                } else {
                    this.N = ''
                    this.E = ''
                    this.N1 = ''
                    this.E1 = ''
                    this.N2 = ''
                    this.E2 = ''
                    this.closeMapSelect()
                }
            },
            deep: true
        },
        isClear: {
            handler (val) {
                if (val){
                    this.$refs.selectLocation.resetFields()
                    this.E = ''
                    this.N = ''
                }
            }
        }
    },
    mounted () {
        this.initMarkerInput()
    },
    methods: {
        /**
             * 打开地图弹窗
             */
        openMapDialog () {
            if (this.disable) return false
            this.dialogVisible = true
            const that = this
            if (this.select === '1') {
                this.N1 = this.strToFloat(this.N)
                this.E1 = this.strToFloat(this.E)
            } else {
                this.N1 = this.N
                this.E1 = this.E
            }
            const onloadView = function () {
                if (that.N1 && that.E1) {
                    that.setMarker()
                    that.map.setView([that.N1 || window.MAP_CENTER[0], that.E1 || window.MAP_CENTER[1]])
                } else {
                    that.map.setView([that.N1 || window.MAP_CENTER[0], that.E1 || window.MAP_CENTER[1]], 14, { animate: true, duration: 0.25 })
                }
            }
            this.$nextTick(() => {
                if (!this.map) {
                    this.map = L.map(this.mapId, {
                        crs: L.CRS.EPSG3857,
                        center: window.MAP_CENTER,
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
                    this.map.on('click', (e) => {
                        this.N1 = e.latlng.lat.toFixed(6)
                        this.E1 = e.latlng.lng.toFixed(6)
                        this.setMarker()
                    })
                    this.map.on('mousemove', (e) => {
                        this.N2 = e.latlng.lat.toFixed(6)
                        this.E2 = e.latlng.lng.toFixed(6)
                    })
                    this.map.on("zoomend", e => {
                        // 获取当前放大或者缩小的等级
                        console.log(e.target.getZoom())
                    })
                }
                onloadView()
                if (this.map) {
                    onloadView()
                }
            })
        },
        /**
             * 绘制地图标记
             */
        setMarker () {
            if (!this.marker) {
                this.$nextTick(() => {
                    try {
                        this.marker = L.marker([this.N1, this.E1], {
                            icon: new L.icon({
                                iconUrl: require("image/selectLocation.png"),
                                iconAnchor: [16, 32]
                            })
                        })
                        this.marker.setLatLng([this.N1, this.E1])
                        this.map.addLayer(this.marker)
                    } catch (e) {
                        console.warn(e)
                        return true
                    }
                })
            } else {
                try {
                    this.marker.setLatLng([this.N1, this.E1])
                    this.map.addLayer(this.marker)
                } catch (e) {
                    return true
                }
            }
            // if(this.map) this.map.setView([this.N1 || 120, this.E1 || 30])
        },
        /**
             * 关闭地图弹出框
             */
        closeMapSelect () {
            this.searchQuery = ''
            if (this.marker) {
                try {
                    this.map.removeLayer(this.marker)
                } catch (e) {
                    return true
                }
            }
            if (this.map) {
                this.map.setView([this.N1 || 30, this.E1 || 120], 14, { animate: true, duration: 0.25 })
            }
        },
        /**
             * 取消
             */
        cancleFun () {
            this.dialogVisible = false
            this.closeMapSelect()
            return false
        },
        /**
             * 确认选择地点
             * @returns {boolean}
             */
        okFun () {
            try {
                this.$refs.selectLocation.resetFields()
            }catch (e) {
                console.log(e)
            }
            this.dialogVisible = false
            if (this.select === '1') { // 当前选中为度分秒，则转换回去
                this.N = this.floatToStr(this.N1)
                this.E = this.floatToStr(this.E1)
            } else {
                this.N = this.N1
                this.E = this.E1
            }
            // this.$emit('getData', this.N, this.E)

            this.sync()
        },
        /**
             * 输入框数据转换
             */
        change (val) {
            if (val === "1") { // 十进制转度分秒
                this.N = this.floatToStr(this.N)
                this.E = this.floatToStr(this.E)
            } else { // 度分秒转十进制
                this.N = this.strToFloat(this.N)
                this.E = this.strToFloat(this.E)
            }
            this.sync()
        },
        /**
             * 十进制转换度分秒
             */
        floatToStr (ft) {
            if (ft !== '' && /^\d+(\.\d+)?$/.test(ft)) {
                let ret = null

                const du = parseInt(ft)
                const fendoc = ft - du
                const fens = (fendoc * 60)
                const fen = parseInt(fens)
                const miaodoc = fens - fen
                const miao = Math.floor(miaodoc * 60 * 100) / 100

                ret = du + "°" + fen + "′" + miao + "″"

                // 返回结果
                return ret
            } else {
                return ''
            }
        },
        /**
             * 度分秒转十进制（度）
             */
        strToFloat (ret) {
            if (ret !== '') {
                let ft = null
                let fen = 0
                let miao = 0
                const splitFirst = ret.split('°')
                const du = parseFloat(splitFirst[0])

                if (isNaN(du)) { return '' }

                if (splitFirst.length > 1) {
                    const splitSecond = splitFirst[1].split('′')
                    fen = parseFloat(splitSecond[0])

                    if (isNaN(fen)) { fen = 0 }

                    if (splitSecond.length > 1) {
                        miao = parseFloat(splitSecond[1])
                        isNaN(fen) && (miao = 0)
                    }
                }
                ft = du + fen / 60 + miao / 3600

                return ft.toFixed(6)
            } else {
                return ''
            }
        },
        /**
             * 输入框校验
             */
        onFilter (val) {
            // 经度，整数部分为0-180小数部分为0到6位 /^(\-|\+)?(((\d|[1-9]\d|1[0-7]\d|0{1,3})\.\d{0,6})|(\d|[1-9]\d|1[0-7]\d|0{1,3})|180\.0{0,6}|180)$/
            // 纬度，整数部分为0-180小数部分为0到6位 /^(\-|\+)?([0-8]?\d{1}\.\d{0,6}|90\.0{0,6}|[0-8]?\d{1}|90)$/;
            if (this.select === "2") { // 度
                if (!/^\d+(\.\d+)?$/.test(this.N) || this.N > 90 || this.N < 0) { this.N = '' }
                if (!/^\d+(\.\d+)?$/.test(this.E) || this.E > 180 || this.E < 0) { this.E = '' }
            } else { // 度分秒
                if (/^\d+(\.\d+)?$/.test(this.N)) {
                    this.N = this.floatToStr(this.N)
                } else {
                    this.N = this.dfmAutoComplate(this.N)
                }

                if (/^\d+(\.\d+)?$/.test(this.E)) {
                    this.E = this.floatToStr(this.E)
                } else {
                    this.E = this.dfmAutoComplate(this.E)
                }
            }
            this.sync()
        },
        /**
             * 度分秒输入自动补全(119°59′52.8″)
             */
        dfmAutoComplate (val) {
            if (/^\d{1,3}°\d{1,2}′\d{1,2}(\.\d{1,2})?″$/.test(val)) {
                return val
            } else if (/^\d{1,3}°\d{1,2}′\d{1,2}(\.\d{1,2})?$/.test(val)) {
                return val + '″'
            } else if (/^\d{1,3}°\d{1,2}′$/.test(val)) {
                return val + '0″'
            } else if (/^\d{1,3}°\d{1,2}$/.test(val)) {
                return val + '′0″'
            } else if (/^\d{1,3}°$/.test(val)) {
                return val + '0′0″'
            } else if (/^\d{1,3}$/.test(val)) {
                return val + '°0′0″'
            } else {
                return ''
            }
        },
        /**
             * 地图选择成功
             */
        sync () {
            if (this.E != '0.000000' || this.E != '0.000000') {
                const arr = [this.N, this.E]
                this.$emit('input', arr, this.locationId)
            }
            // 触发表单验证
            // this.dispatch('ElFormItem', 'el.form.change', [arr])
        },
        /**
             * 初始话坐标
             */
        initMarkerInput () {
            this.N = ''
            this.E = ''
            this.N1 = 0
            this.E1 = 0
            this.N2 = ''
            this.E2 = ''
            if (Array.isArray(this.value)) {
                let [n = this.value[0], e = this.value[1], s = '0'] = this.value
                if (s === '0') {
                    if (/^\d{1,3}°(\d{1,2}′(\d{1,2}(\.\d{1,2})?″)?)?$/.test(n) &&
                            /^\d{1,3}°(\d{1,2}′(\d{1,2}(\.\d{1,2})?″)?)?$/.test(e)
                    ) { // 度分秒
                        s = '1'
                    } else { // 度
                        s = '2'
                    }
                }
                this.select = s
                this.N = n
                this.E = e

                // this.setMarke
            }
        },
        inputChange () {
            // const arr = [Number(this.form.N).toFixed(6), Number(this.form.E).toFixed(6), this.select]
            const arr = [Number(this.form.N), Number(this.form.E), this.select]
            this.$emit('input', arr, this.locationId)
        },
        /**
             * 地图搜索
             */
        async getLocationQuery () {
            const res = await this.$jsonp(map.url, { key: map.key, keywords: this.searchQuery, offset: 1 })
            if (res.info == 'OK' && res.pois.length > 0){
                console.log(res.pois[0])
                const temp = res.pois[0].location.split(',')
                const loacation = await coordtransform.gcj02towgs84(temp[0], temp[1])
                this.N1 = loacation[1].toFixed(6)
                this.E1 = loacation[0].toFixed(6)
                this.setMarker()
                this.map.setView([this.N1 || 30, this.E1 || 120])
            }
        },
        async checkoutForm() {
            return new Promise((resolve, reject) => {
                this.$refs['selectLocation'].validate(async valid => {
                    resolve(valid)
                })
            })
        }
    }
}
</script>
<style lang="stylus" scoped>
    .select-location
        width 320px
        position relative
        .select-location-con
            display flex
            justify-content space-between
            >>>.select-longitude
            >>>.select-latitude
                width 140px !important
                margin-top 0
                margin-right 0
                margin-left 0
                position relative
                    .el-input__inner
                        width 140px !important
        .map-icon
            margin-left 8px
            color #E12234
            font-size 24px
            vertical-align middle
            cursor pointer
            position: absolute
            top 50%
            right -36px
            transform translateY(-50%)
        .map-box
            height 380px
            border 1px solid #E0E0E0
            overflow hidden
        .map-search
            position absolute
            right 32px
            top 70px
            z-index: 999
        .mapTip
            position absolute
            left 50%
            bottom 0
            margin-left -180px
            width 360px
            height 28px
            background rgba(0, 0, 0, 0.6)
            border-radius 28px
            font-size 0
            z-index 999
            .text
                display inline-block
                width 180px
                line-height 28px
                text-align center
                font-size 12px
                color #fff
        .selct-dialog
            .select-location-dialog
                 >>>.el-dialog
                         margin-top 8vh !important
</style>
