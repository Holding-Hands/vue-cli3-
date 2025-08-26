/**
 * @Description: 自定义指令，处理下拉框定位
 * @author Marvin
 * @email yongfeide123@gmail.com
 * @date 2019/12/13
 */
let lock = true
let el = null
let MousedownEvent = null
let MouseupEvent = null
try {
    MousedownEvent = new Event('mousedown', { bubbles: true })
    MouseupEvent = new Event('mouseup', { bubbles: true })
}catch (e) {
    try {
        MousedownEvent = document.createEvent("HTMLEvents")
        MousedownEvent.initEvent("mousedown", false, true)

        MouseupEvent = document.createEvent("HTMLEvents")
        MouseupEvent.initEvent("mouseup", false, true)
    }catch (err) {
        console.log(err)
    }
}
const fakeClickOutSide = () => {
    document.dispatchEvent(MousedownEvent)
    document.dispatchEvent(MouseupEvent)
    lock = true
}
const mousedownHandle = e => {
    let classList = e.target.classList
    if(classList.contains('el-select__caret') || classList.contains('el-input__inner')) {
        lock = false
        return
    }
    if(lock) return
    fakeClickOutSide()
}
const mousewheelHandle = e => {
    let attrClass = ''
    if(e.path.length > 4) {
        attrClass = e.path[e.path.length - 5].getAttribute('class')
    }
    if(lock || e.target.classList.contains('el-select-dropdown__item') || e.target.parentNode.classList.contains('el-select-dropdown__item') || (attrClass && attrClass.indexOf('el-popover') > -1 && (attrClass && attrClass.indexOf('el-tree-select-popper') > -1))) return
    fakeClickOutSide()
}
const eventListener = (type) => {
    el[type + 'EventListener']('mousedown', mousedownHandle)
    window[type + 'EventListener']('mousewheel', mousewheelHandle)
    window[type + 'EventListener']('DOMMouseScroll', mousewheelHandle) // fireFox 3.5+ 
    let scrollbar = document.getElementsByClassName("el-scrollbar")
    if(scrollbar && scrollbar.length){
        let wrap = scrollbar[0].children[0]
        wrap[type + 'EventListener']('scroll', mousewheelHandle)
    }
}
export default {
    mounted() {
        el = this.$root.$el
        el.addFakeClickOutSideEventCount = el.addFakeClickOutSideEventCount || 0;
        (! el.addFakeClickOutSideEventCount) && this.$nextTick(() => {
            eventListener('add')
        })
        el.addFakeClickOutSideEventCount += 1
    },
    destroyed() {
        eventListener('remove')
        el.addFakeClickOutSideEventCount -= 1
    },
}