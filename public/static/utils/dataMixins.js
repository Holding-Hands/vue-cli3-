/*
 * @Descripttion: 
 * @version: 
 * @Author: admin
 * @Date: 2021-09-06 19:08:06
 * @LastEditors: admin
 */
import { getAllRegionData, getAllWaterData } from 'script/utils/comm.js' 
export default {
    name: 'dataMixins',
    data() {
        return {
            allregiondata: [], //所有区域信息
            allwaterdata: [], //所有水域信息
            importAccept: '.xls,.xlsx', // 导入文件类型
        }
    },
    destroyed() {
        
    },
    created() {
        this.initData()
    },
    computed: {

    },
    methods: {
        /**
         * @name: beforeUploadImport
         * @test: test font
         * @msg: 导入文件大小限制50M以内
         * @param {*} file
         * @return {*}
         */
        beforeUploadImport(file) {
            if (file.size / 1024 / 1024 > 5) {
                this.$message({
                    message: '上传文件大小不能超过 5MB!',
                    type: 'error'
                })
                return false
            }
        },
        /**
         * @name: initData
         * @test: test font
         * @msg: 初始化获取全局数据
         * @param {*}
         * @return {*}
         */
        async initData() {
            try {
                this.allregiondata = JSON.parse(window.localStorage.getItem("allregiondata"))
            } catch (e) {
                this.allregiondata = []
            }
            try {
                this.allwaterdata = JSON.parse(window.localStorage.getItem("allwaterdata"))
            } catch(e) {
                this.allwaterdata = []
            }
            if (!this.allregiondata || !this.allregiondata.length) {
                this.allregiondata = await getAllRegionData()
            }
            if(!this.allwaterdata || !this.allwaterdata.length) {
                this.allwaterdata = await getAllWaterData()
            }
        },
        /**
         * @name: comRegionName
         * @test: test font
         * @msg: 计算区域名称
         * @param {*}
         * @return {*}
         */
        comRegionName(data,id) {
            let returlName = ''
            if(data && Array.isArray(data)) {
                data.forEach(item=>{
                    if(item.id == id) {
                        returlName = item.label
                    }
                })
            }
            return returlName
        },
    }
}