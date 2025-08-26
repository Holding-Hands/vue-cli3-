import LoadScript from "script/utils/loadScript"

/**
 * @description 二维码工具包（操作均为异步） correctLev： 暂时采用最高级容错级别
 * @example 
 * *  const json = { '设备类型': 设备类型, '监测因子': '监测因子', '设备名称':'设备名称', '生产厂商': '生产厂商' }
 * *  const qrCodeUtils = new QrCodeUtils(true, json, { width: 128, height: 128, colorDark: "#000000", colorLight: "#ccc", correctLev: 0 })
 * *  const qrCode = await qrCodeUtils.render()  // 返回一个二维码实例
 * *  const str = await qrCodeUtils.qrCodeToBase64Img(qrCode)  // 返回二维码的base64字符串
 */
export class QrCodeUtils {
    constructor(isDownload = false, json = {}, config = { width: 128, height: 128, colorDark: "#f60", colorLight: "#ccc", correctLev: 0  }, options = { qrCodeScriptUrl: 'static/qrcode.min.js', jsZipScriptUrl: 'static/jszip.min.js' }, dom = null) {
        this.qRCode = null
        this.dom = dom
        this.json = json
        this.qrCodeScriptUrl = options.qrCodeScriptUrl
        this.jsZipScriptUrl = options.jsZipScriptUrl
        this.correctLev = config.correctLev
        this.width = config.width
        this.height = config.height
        this.colorDark = config.colorDark
        this.colorLight = config.colorLight
    }

    /**
     * 按需加载第三方插件（避免app包过大）
     */
    loadUtilsScript(url, globalName = 'QRCode') {
        return new Promise(((resolve, reject) => {
            try {
                LoadScript(globalName, url, (err) =>{
                    if (err) {
                        console.warn(err)
                        reject(err)
                    }
                    resolve(window[globalName])
                })
            }catch (e) {
                reject(e)
            }
        }))
    }

    /**
     * 二维码(canvas)转化为base64字符串
     * @param resources
     */
    qrCodeToBase64Img(resources) {
        try {
            if(!resources) {
                throw new Error('QrCode not allowed null')
            }
            let canvas = resources._el.querySelector("canvas")
            const base64Text = canvas.toDataURL("image/png")  // 转为为base64
            return base64Text
        }catch (e) {
            console.log(e)
            // throw new Error(e.message)
        }
    }

    /**
     * 生成一个二维码
     * @return {Qrcode} 二维码实例
     */
    async render() {
        let dom = this.dom ? this.dom :  document.createElement('div')
        // eslint-disable-next-line no-async-promise-executor
        return new Promise(async (resolve, reject) => {
            await this.loadUtilsScript(this.qrCodeScriptUrl, 'QRCode')
            setTimeout(() => {
                if (window.QRCode){
                    // eslint-disable-next-line no-undef
                    const qrCode = new QRCode(dom, {
                        text: this.jsonDataToStr(this.json),
                        width: this.width,
                        height: this.height,
                        colorDark: this.colorDark,
                        colorLight: this.colorLight,
                        // correctLevel: this.correctLev
                        // eslint-disable-next-line no-undef
                        correctLevel: QRCode.CorrectLevel.H
                    })
                    resolve(qrCode)
                }
                resolve(null)
            }, 250)
        })
    }

    /**
     * 将json数据转换我为字符串
     * @param json  {Object}
     * @return {string}
     */
    jsonDataToStr(json) {
        let str = ''
        for(let item in json) {
            str += item + ':' + json[item] + ';'
        }
        return str
    }

    /**
     * base64转化为Blob对象
     * @param base64
     * @return {Blob}
     */
    getBlob(base64) {
        const mimeString = base64.split(',')[0].split(':')[1].split(';')[0] // mime类型
        const byteString = atob(base64.split(',')[1])
        const arrayBuffer = new ArrayBuffer(byteString.length)
        const intArray = new Uint8Array(arrayBuffer)
        for (let i = 0; i < byteString.length; i += 1) {
            intArray[i] = byteString.charCodeAt(i)
        }
        return new Blob([intArray], {
            type: mimeString
        })
    }

    /**
     * base64转化为图片（采用canvas绘制）
     * @param base64Str
     * @return Image
     */
    async base64ToQrCode(base64Str) {
        // eslint-disable-next-line no-async-promise-executor
        return new Promise(async (resolve, reject) => {
            let basePic = null
            const img = new Image()
            img.setAttribute('crossOrigin', 'anonymous')
            img.src = base64Str
            img.onload = function () {
                const canvas = document.createElement("canvas")
                canvas.width = this.width
                canvas.height = this.height

                const ctx = canvas.getContext("2d")
                ctx.drawImage(this, 0, 0)

                const dataURL = canvas.toDataURL("image/png")
                basePic = dataURL.replace(/^data:image\/(png|jpg);base64,/, "")
                resolve(img)
            }
        })
        
    }

    /**
     * 打包下载二维码图片(将base64转换为Blob二进制数据)
     * @param list {Array<item: <value: <String>, fileName：<String>>>>} base64图片集合
     */
    async downLoadMultipleQrCode (list) {
        console.log(list)
        // eslint-disable-next-line no-async-promise-executor
        return new Promise((async (resolve, reject) => {
            await this.loadUtilsScript(this.jsZipScriptUrl, 'JSZip')
            setTimeout(async () => {
                if (window.JSZip){
                    // eslint-disable-next-line no-undef
                    const zip = new JSZip()
                    for (let i = 0; i < list.length; i++) {
                        const img = zip.folder("二维码")
                        // const imgFile = await this.getBlob(list[i].value)
                        // 简化流程, 不用转换blob
                        const imgArr = list[i].value.split(',')
                        img.file(list[i].fileName + '.png', imgArr[1], { base64: true })
                    }
                    zip.generateAsync({ type: "blob" }).then(function(content) {
                        if (navigator.msSaveBlob) {
                            // 兼容ie下载文件问题
                            const filename = '二维码' + '.zip'
                            // IE的Blob保存方法
                            navigator.msSaveBlob(content, filename)
                        }else {
                            const filename = '二维码' + '.zip'
                            const eleLink = document.createElement('a')
                            eleLink.download = filename
                            eleLink.style.display = 'none'
                            eleLink.href = URL.createObjectURL(content)
                            document.body.appendChild(eleLink)
                            eleLink.click()
                            document.body.removeChild(eleLink)
                        }
                    }).catch((e) => {
                        console.log(e)
                    })
                    resolve(true)
                }
                resolve(false)
            }, 250)
        }))
    }

    /**
     * 单独下载一个二维码
     * @param   <Blob | string> blob实例或者是base64字符串
     * @param fileName <String> 指定下载的文件名
     */
    async downLoadAloneQrCode(file, fileName) {
        return new Promise((resolve, reject) => {
            let blob = typeof file == 'string' ? this.getBlob(file) : file
            try {
                if (navigator.msSaveBlob) {
                    // 兼容ie下载文件问题
                    let newFileName = fileName.indexOf('.png')  <= -1 ? fileName + '.png' : fileName
                    // IE的Blob保存方法
                    navigator.msSaveBlob(blob, newFileName)
                } else {
                    const link = document.createElement('a')
                    const href = window.URL.createObjectURL(blob)
                    link.href = href
                    link.download = fileName
                    document.body.appendChild(link)
                    link.click()
                    setTimeout(function () {
                        window.URL.revokeObjectURL(href)
                        document.body.removeChild(link)
                        resolve(true)
                    }, 200)
                }
            }catch (e) {
                resolve(false)
            }
            
        })
        
    }
}