module.exports = {
    root: true,
    env: {
        node: true,
    },
    extends: ['plugin:vue/essential', 'eslint:recommended', '@vue/prettier'],
    parserOptions: {
        parser: 'babel-eslint',
    },
    // 全局变量
    globals: {
        moment: false,
        _:false,
        ENV:false,
    },
    rules: {
        'space-before-function-paren': 0, //函数定义时括号前面要有空格
        'no-console': 'off',
        'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    },
}
