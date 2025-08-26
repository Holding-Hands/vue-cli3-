const innerNet = /^(0|127|172|localhost)/.test(location.hostname)
// const serverIp = 'http://wgms-test.fpi-inc.site'
const serverIp = 'http://wgms.dev.fpi-inc.site'

const baseUrl = innerNet ? serverIp : `${location.protocol}//${location.host}`
const webHomePage = innerNet ? `http://127.0.0.1:${location.port}` : '/wgms-archives-manager-web'

window.ENV = {
    domain: baseUrl,
    casDomain: '/cas', // cas服务
    wgmsArchivesWeb: '/wgms-base-server/api/v1.0', // 河湖档案
    wgmsBaseWeb: '/wgms-base-server/api/v1.0', // 水网格基础信息管理系统
    envStandardManagerWebDomain: '/env-standard-manager-server/api/v1.0', // 水环境标准管理系统
    envBasicInformationManagerWebDomain: '/basic-information-manager-server/api/v2.0', // 环境基础信息管理系统
    permissionDomain: '/bsp-permission-server', // 权限服务
    userDomain: '/simple-user-center-server', // 用户服务
    pollutionDomain: '/bmp-company-manager-server/api/v1', // 污染源档案
    pollutionDomainNew: '/bmp-company-manager-server/api/v2', // 污染源档案 2.0
    configDomain: '/nacos', // 配置服务
    webHomePage: webHomePage, // cas跳转地址
    fileDomain: '/file-base-server', // 文件服务
    sysConfig: {
        factorCategoryCode: 'w',
    },
}
