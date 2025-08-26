/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
// const DC = require("json-loader!yaml-loader!./dc.yml")

const ENV = window.ENV

// 是否是内网环境
const innerNet = process.env.NODE_ENV === 'dev' ? true : /^(0|127|172|localhost)/.test(location.hostname)

// 当前域名
let domain = innerNet ? '/apis' : ENV.domain

// 水环境基础信息管理系统wgmsArchivesWeb
const baseURL = domain + ENV.wgmsBaseWeb
// 河湖档案管理系统
const archivesUrl = domain + ENV.wgmsArchivesWeb

const archivesBaseUrl = domain + ENV.wgmsArchivesWeb
// 用户接口地址
const userBaseURL = domain + ENV.userDomain
// 污染源档案
const pollutionUrl = domain + ENV.pollutionDomain

// 污染源档案===2.0
const pollutionUrlNew = domain + ENV.pollutionDomainNew

// 文件服务
const fileBaseURL = domain + ENV.userDomain

// 环境标准
const esmsBaseUrl = domain + ENV.envStandardManagerWebDomain
// 环境基础
const bimsBaseUrl = domain + ENV.envBasicInformationManagerWebDomain
// 权限服务地址
const permissionBaseURL = domain + ENV.permissionDomain

// cas单点登录地址
const casBaseURL = domain + ENV.casDomain

// 当前前端页面地址
const webHomePage = ENV.webHomePage

const configDomain = domain + ENV.configDomain
// 当前web页面访问地址
const webHomePageStr = encodeURIComponent(webHomePage)
console.log('ENV.domain + ENV.userDomain::',ENV.domain, ENV.userDomain)
// 未登录，跳转到cas登录地址
const bspURL = `${ENV.domain + ENV.casDomain}/login?service=${ENV.domain + ENV.userDomain}/userCenter/auth/authUser?redirectUrl=${webHomePageStr}`

const logoutURL = `${ENV.domain + ENV.casDomain}/logout?service=${webHomePageStr}`
module.exports = {
    innerNet,
    logoutURL,
    domain,
    baseURL,
    esmsBaseUrl,
    casBaseURL,
    bspURL,
    userBaseURL,
    fileBaseURL,
    permissionBaseURL,
    webHomePage,
    bimsBaseUrl,
    archivesUrl,
    configDomain,
    pollutionUrl,
    pollutionUrlNew,
    // DC,
    layers: ENV.layers,
    ENV
}

