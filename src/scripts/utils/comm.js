/*
 * @Descripttion: 
 * @version: 
 * @Author: admin
 * @Date: 2021-09-06 15:56:43
 * @LastEditors: admin
 */
import Vue from 'vue'
import { $get } from "../../api"
/**
 * 查询指定code下级所有区域信息（区域）
 */
export const getAllRegionData = () => {
    const url = `/client/region/queryChildListByCode?code=${window.ENV.sysConfig.regionCode}`
    const resp = $get(url,{},'bims')
    if (resp){
        window.localStorage.setItem('allregiondata', JSON.stringify(resp))  // 存储在本地
    }
    return resp
}

/**
 * 查询指定code下级所有流域信息（水系）
 */
export const getAllWaterData = () => {
    const url = "/client/watershed/queryChildListByCode?codes=GA"
    const resp = $get(url,{},'bims')
    if (resp){
        window.localStorage.setItem('allwaterdata', JSON.stringify(resp))  // 存储在本地
    }
    return resp
}