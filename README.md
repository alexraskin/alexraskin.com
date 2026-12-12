# website

Hugo site with its own layouts in `layouts/` (JetBrains Mono, Catppuccin Macchiato colors in `assets/css/main.css`), served from S3 + CloudFront. `mise run build` renders into `public/` (gitignored).

```sh
mise trust && mise install && pre-commit install  # first time only
mise run dev                 # hugo server
```

## CV

`cv/` holds the LaTeX CV (`main.tex`, `cv.cls`). `mise run cv:build` compiles it
with TeX Live in Docker into `static/cv/alexander-raskin.pdf` (gitignored), served
at `/cv/alexander-raskin.pdf`; `mise run build` runs it first, so CI needs no extra
step. The web version at `/cv/` is `content/cv.md`; keep the two in step.

## Infrastructure and deployment

Shared with the other Hugo sites through
[alexraskin/terraform-hugo-module](https://github.com/alexraskin/terraform-hugo-module):
its `site` and `route53_dns` modules make up `infrastructure/terraform/`, its
`deploy_role` the CI role in `bootstrap/` (applied by hand), and its reusable
workflow runs CI. `mise run deploy` (`hugo deploy`) uploads `public/` with the
targets and cache rules under `[deployment]` in `hugo.toml`.

```sh
mise run lint                    # pre-commit hooks
mise run tf:init && mise run tf:plan && mise run tf:apply
mise run build && mise run deploy
```

`.github/workflows/deploy.yml` lints and builds every push/PR and, on `main`,
applies Terraform and deploys via GitHub OIDC (role `github-deploy-alexraskin-prod`,
`prod` environment only).
