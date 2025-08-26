# pc端升级模板说明文件

##升级注意事项

-项目升级步骤为

1、替换（core-js保留）package.json文件中dependencies项（如果项目符合标准的结构，devDependencies已经相应修改过，不做改动（如果有特殊编译所需插件请相应调整），否则请相应调整）

2、替换项目src文件夹

3、出现找不到xx模块报错，大多为别名问题，找出项目中未注册使用别名，添加相应别名

## node

```
node >= 12
```

## Project setup

```
yarn install
```

### Compiles and hot-reloads for development

```
yarn serve
```

### Compiles and minifies for production

```
yarn build
```

### Lints and fixes files

```
yarn lint
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).
