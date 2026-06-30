module.exports = {
  // 安装阶段：拉取依赖、配置环境
  install: async (ctx) => {
    // 进入项目目录
    await ctx.cd(ctx.dir);
    // 安装 Node.js 依赖
    await ctx.exec(`npm install`);
  },
  // 运行阶段：启动项目
  run: async (ctx) => {
    await ctx.cd(ctx.dir);
    // 启动命令，根据项目的实际启动脚本改，比如有的是 npm run dev
    await ctx.exec(`npm start`);
  }
}