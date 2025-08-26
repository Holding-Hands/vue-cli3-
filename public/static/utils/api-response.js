/**
 * @Description: 类
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
import Vue from 'vue'
//应答消息
export function responseMsg(success, title, callback) {
    console.log(success)
    if (success) {

        Vue.prototype.$message({
            message: title + "成功！",
            type: "success",
            center: true
        })
        if (typeof callback === "function") {
            callback()
        }
    } else {
        Vue.prototype.$message({
            message: title + "错误！",
            type: "error"
        })
        if (typeof callback === "function") {
            callback()
        }
    }
}

//删除确定
export function confirmDelete(path, callback, params, server) {
    Vue.prototype.$confirm("此操作将永久删除该数据, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
    }).then(() => {
        Vue.prototype.$delete(path, params, server).then(response => {
            responseMsg(response.success, "删除", callback)
        })
    }).catch(() => { })
}
