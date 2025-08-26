import Vue from 'vue'

Vue.use({
    install(Vue) {  
        Vue.prototype.$dialog = (type, opt = {}) => {
            // console.log('dialog', this)
            return new Promise(resolve => resolve(1))
        }
    }
})
