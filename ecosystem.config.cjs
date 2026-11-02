module.exports = {
  apps: [
    {
      name: "witaa",
      cwd: "/opt/apps/witaa-floor",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3090",
      interpreter: "/root/.nvm/versions/node/v22.23.2/bin/node",
      env: {
        NODE_ENV: "production",
      },
      error_file: "/var/log/witaa/error.log",
      out_file: "/var/log/witaa/out.log",
      merge_logs: true,
    },
  ],
};
