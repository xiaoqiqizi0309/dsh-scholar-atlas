    /* ------------------------------------------------------------------ */
    /* Styles                                                              */
    /* ------------------------------------------------------------------ */

    const CSS = `
.sa-root{height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:"Segoe UI","PingFang SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;font-size:13px;line-height:1.5;}
.sa-root *,.sa-root *::before,.sa-root *::after{box-sizing:border-box;}
.sa-root button,.sa-root input,.sa-root select,.sa-root textarea{font-family:inherit;}
.sa-root ::selection{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent);}
.sa-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
.sa-icon{display:block;flex:none;}
.sa-spinner{width:13px;height:13px;border-radius:50%;border:2px solid color-mix(in srgb,currentColor 25%,transparent);border-top-color:currentColor;animation:sa-spin .7s linear infinite;flex:none;}
@keyframes sa-spin{to{transform:rotate(360deg);}}
@keyframes sa-fade{from{opacity:0;}to{opacity:1;}}
@keyframes sa-rise{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
@keyframes sa-toast{from{opacity:0;transform:translate(-50%,8px);}to{opacity:1;transform:translate(-50%,0);}}

.sa-topbar{flex:none;height:58px;display:flex;align-items:center;gap:18px;padding:0 20px;background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1);position:relative;z-index:2;}
.sa-brand{display:flex;align-items:center;gap:10px;flex:none;min-width:0;}
.sa-brand-mark{width:31px;height:31px;border-radius:9px;overflow:hidden;flex:none;box-shadow:0 3px 10px color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);}
.sa-brand-text{display:flex;flex-direction:column;min-width:0;line-height:1.25;}
.sa-brand-name{font-size:13.5px;font-weight:700;letter-spacing:.01em;white-space:nowrap;}
.sa-brand-sub{font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap;letter-spacing:.02em;}
.sa-tabs{flex:1;min-width:0;display:flex;align-self:stretch;gap:1px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;}
.sa-tabs::-webkit-scrollbar{display:none;}
.sa-tab{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1;padding:0 11px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap;border-bottom:2px solid transparent;border-top:2px solid transparent;transition:color .15s ease,background .15s ease,border-color .15s ease;}
.sa-tab:hover{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,transparent);}
.sa-tab[aria-selected="true"]{color:var(--dsw-alias-brand-primary);border-bottom-color:var(--dsw-alias-brand-primary);font-weight:650;}
.sa-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-3px;border-radius:6px;}
.sa-top-status{display:flex;align-items:center;gap:7px;flex:none;color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;}
.sa-status-item{display:inline-flex;align-items:center;gap:5px;}
.sa-status-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-success-primary);flex:none;}
.sa-status-item[data-state="saving"] .sa-status-dot{background:var(--dsw-alias-state-warn-primary);animation:sa-pulse 1s ease infinite;}
.sa-status-item[data-state="failed"]{color:var(--dsw-alias-state-error-primary);}
.sa-status-item[data-state="failed"] .sa-status-dot{background:var(--dsw-alias-state-error-primary);}
@keyframes sa-pulse{50%{opacity:.3;}}
.sa-local-chip{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);color:var(--dsw-alias-state-success-primary);font-size:10.5px;font-weight:600;}

.sa-body{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:24px clamp(16px,3vw,34px) 54px;scroll-behavior:smooth;}
.sa-inner{width:100%;max-width:1180px;margin:0 auto;}
.sa-page{animation:sa-rise .22s ease;}
.sa-page-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:0 0 18px;}
.sa-page-title{margin:0;font-size:24px;line-height:1.25;font-weight:680;letter-spacing:-.01em;}
.sa-page-sub{margin-top:4px;color:var(--dsw-alias-label-secondary);font-size:13px;}
.sa-eyebrow{font-size:11.5px;line-height:1.3;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.sa-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.sa-section-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px;}
.sa-section-title{margin:0;font-size:15px;font-weight:650;line-height:1.35;}
.sa-section-sub{margin-top:2px;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.4;}
.sa-section-actions{display:flex;align-items:center;gap:6px;flex:none;}

.sa-card{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:17px 18px;min-width:0;}
.sa-card-flat{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 55%,transparent);}
.sa-card-danger{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 28%,var(--dsw-alias-border-l1));}

.sa-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:0 12px;border-radius:8px;border:1px solid transparent;background:transparent;color:var(--dsw-alias-label-primary);font-size:12.5px;font-weight:600;line-height:1;cursor:pointer;white-space:nowrap;transition:background .15s ease,border-color .15s ease,color .15s ease,transform .1s ease;user-select:none;}
.sa-btn:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.sa-btn:active{transform:translateY(1px);}
.sa-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.sa-btn:disabled{opacity:.45;cursor:not-allowed;transform:none;background:transparent;}
.sa-btn-primary{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);}
.sa-btn-primary:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 88%,var(--dsw-alias-label-primary));}
.sa-btn-primary:disabled{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 50%,transparent);}
.sa-btn-secondary{border-color:var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);}
.sa-btn-secondary:hover{background:var(--dsw-alias-bg-layer-2);}
.sa-btn-ghost{color:var(--dsw-alias-label-secondary);}
.sa-btn-ghost:hover{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.sa-btn-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 28%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent);}
.sa-btn-danger:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 13%,transparent);}
.sa-btn-sm{min-height:27px;padding:0 9px;font-size:11.5px;border-radius:7px;}
.sa-btn-lg{min-height:38px;padding:0 16px;font-size:13px;border-radius:10px;}
.sa-btn-icon{width:30px;padding:0;flex:none;}
.sa-btn-icon.sa-btn-sm{width:27px;}
.sa-btn-link{appearance:none;background:none;border:0;padding:0;color:var(--dsw-alias-brand-primary);font-size:inherit;font-weight:600;cursor:pointer;text-decoration:none;}
.sa-btn-link:hover{text-decoration:underline;}
.sa-link{color:var(--dsw-alias-brand-primary);text-decoration:none;word-break:break-word;}
.sa-link:hover{text-decoration:underline;}
.sa-inline-error{display:flex;align-items:flex-start;gap:7px;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent);color:var(--dsw-alias-state-error-primary);font-size:11.5px;line-height:1.45;margin-top:10px;}
.sa-inline-note{display:flex;align-items:flex-start;gap:7px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.5;}
.sa-inline-note .sa-icon{margin-top:2px;color:var(--dsw-alias-label-secondary);}

.sa-input,.sa-select,.sa-textarea{width:100%;min-width:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;font-size:12.5px;line-height:1.4;outline:none;transition:border-color .15s ease,box-shadow .15s ease;}
.sa-input,.sa-select{min-height:34px;}
.sa-input::placeholder,.sa-textarea::placeholder{color:color-mix(in srgb,var(--dsw-alias-label-secondary) 72%,transparent);}
.sa-input:focus,.sa-select:focus,.sa-textarea:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);}
.sa-input:disabled,.sa-select:disabled,.sa-textarea:disabled{opacity:.55;cursor:not-allowed;}
.sa-textarea{resize:vertical;min-height:84px;line-height:1.55;}
.sa-select{padding-right:28px;}
.sa-input-sm{min-height:29px;padding:5px 8px;font-size:12px;}
.sa-search{position:relative;flex:1;min-width:160px;}
.sa-search .sa-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--dsw-alias-label-secondary);pointer-events:none;}
.sa-search .sa-input{padding-left:31px;}
.sa-field{display:flex;flex-direction:column;gap:5px;min-width:0;}
.sa-field-wide{grid-column:1/-1;}
.sa-field-label{font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);line-height:1.35;}
.sa-field-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 16px;}
.sa-form-section{padding:0 0 16px;margin:0 0 16px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.sa-form-section:last-child{border-bottom:0;margin-bottom:0;padding-bottom:0;}
.sa-form-section-title{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 0 11px;}
.sa-check{display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:12.5px;line-height:1.45;}
.sa-check input{width:15px;height:15px;margin:2px 0 0;accent-color:var(--dsw-alias-brand-primary);flex:none;}
.sa-check-copy{display:flex;flex-direction:column;gap:1px;}
.sa-check-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.sa-seg{display:inline-flex;padding:3px;border-radius:9px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);gap:2px;max-width:100%;overflow-x:auto;scrollbar-width:none;}
.sa-seg::-webkit-scrollbar{display:none;}
.sa-seg-btn{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:600;padding:6px 10px;border-radius:6px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;}
.sa-seg-btn:hover{color:var(--dsw-alias-label-primary);}
.sa-seg-btn[aria-pressed="true"],.sa-seg-btn[aria-selected="true"]{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);}
.sa-seg-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px;}

.sa-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:1.2;text-decoration:none;}
.sa-chip:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2);}
a.sa-chip{cursor:pointer;}
.sa-chips{display:flex;flex-wrap:wrap;gap:6px;}
.sa-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:5px;font-size:9.5px;font-weight:650;line-height:1.3;letter-spacing:.02em;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);white-space:nowrap;}
.sa-badge[data-source="wos"]{color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent);}
.sa-badge[data-source="openalex"]{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent);}
.sa-badge[data-source="orcid"]{color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 12%,transparent);}
.sa-badge[data-source="demo"]{color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent);}
.sa-badge-dot{width:5px;height:5px;border-radius:50%;background:currentColor;flex:none;}
.sa-badges{display:flex;flex-wrap:wrap;gap:5px;align-items:center;}

.sa-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:26px 16px;gap:5px;color:var(--dsw-alias-label-secondary);}
.sa-empty-icon{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);color:var(--dsw-alias-label-secondary);margin-bottom:4px;}
.sa-empty-title{font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary);}
.sa-empty-desc{font-size:12.5px;line-height:1.5;max-width:360px;}

.sa-hero{position:relative;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px 26px;border-radius:18px;border:1px solid var(--dsw-alias-border-l1);overflow:hidden;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 58%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 6%,var(--dsw-alias-bg-layer-1)));}
.sa-hero::after{content:"";position:absolute;width:260px;height:260px;border-radius:50%;right:-110px;top:-130px;background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent),transparent 68%);pointer-events:none;}
.sa-hero-main{display:flex;align-items:center;gap:20px;min-width:0;position:relative;z-index:1;}
.sa-avatar{width:68px;height:68px;border-radius:21px;display:grid;place-items:center;flex:none;font-family:Georgia,"Times New Roman",serif;font-size:27px;font-weight:700;color:var(--dsw-alias-bg-base);background:linear-gradient(145deg,var(--dsw-alias-brand-primary),color-mix(in srgb,var(--dsw-alias-brand-primary) 58%,var(--dsw-alias-state-success-primary)));box-shadow:0 10px 24px color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent);letter-spacing:-.02em;}
.sa-hero-info{min-width:0;}
.sa-hero-name{margin:0;font-size:24px;line-height:1.2;font-weight:700;letter-spacing:-.01em;word-break:break-word;}
.sa-hero-title{margin-top:5px;font-size:14px;font-weight:600;color:var(--dsw-alias-brand-primary);line-height:1.4;}
.sa-hero-affil{margin-top:2px;font-size:13px;color:var(--dsw-alias-label-secondary);line-height:1.45;}
.sa-hero-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
.sa-hero-side{display:flex;align-items:center;gap:18px;flex:none;position:relative;z-index:1;}
.sa-progress{display:flex;align-items:center;gap:9px;}
.sa-progress-ring{position:relative;width:54px;height:54px;flex:none;}
.sa-progress-ring svg{display:block;width:54px;height:54px;transform:rotate(-90deg);}
.sa-progress-track{fill:none;stroke:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);stroke-width:5;}
.sa-progress-value{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:5;stroke-linecap:round;}
.sa-progress-num{position:absolute;inset:0;display:grid;place-items:center;font-size:12.5px;font-weight:700;font-variant-numeric:tabular-nums;}
.sa-progress-copy{display:flex;flex-direction:column;gap:1px;font-size:11px;color:var(--dsw-alias-label-secondary);max-width:110px;line-height:1.35;}
.sa-progress-copy b{font-size:12.5px;color:var(--dsw-alias-label-primary);font-weight:650;}
.sa-hero-actions{display:flex;flex-direction:column;gap:7px;align-items:stretch;}
.sa-hero-actions .sa-btn{justify-content:flex-start;}

.sa-demo-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px;padding:9px 13px;border-radius:10px;border:1px dashed color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,transparent);font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.sa-demo-banner b{color:var(--dsw-alias-brand-primary);display:inline-flex;align-items:center;gap:5px;margin-right:6px;font-weight:650;}

.sa-metric-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px;}
.sa-metric-card{position:relative;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:15px 16px 13px;min-width:0;overflow:hidden;}
.sa-metric-card::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:0 3px 3px 0;background:var(--dsw-alias-brand-primary);opacity:.8;}
.sa-metric-card:nth-child(2)::before{background:var(--dsw-alias-state-success-primary);}
.sa-metric-card:nth-child(3)::before{background:var(--dsw-alias-state-warn-primary);}
.sa-metric-card:nth-child(4)::before{background:var(--dsw-alias-state-idle-primary);}
.sa-metric-top{display:flex;align-items:center;justify-content:space-between;gap:8px;}
.sa-metric-label{font-size:12.5px;font-weight:650;color:var(--dsw-alias-label-secondary);letter-spacing:.02em;}
.sa-metric-icon{width:25px;height:25px;border-radius:8px;display:grid;place-items:center;color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,transparent);flex:none;}
.sa-metric-card:nth-child(2) .sa-metric-icon{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);}
.sa-metric-card:nth-child(3) .sa-metric-icon{color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 11%,transparent);}
.sa-metric-card:nth-child(4) .sa-metric-icon{color:var(--dsw-alias-state-idle-primary);background:color-mix(in srgb,var(--dsw-alias-state-idle-primary) 11%,transparent);}
.sa-metric-value{margin-top:7px;font-size:28px;font-weight:700;line-height:1.1;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
.sa-metric-foot{margin-top:7px;font-size:11.5px;line-height:1.4;color:var(--dsw-alias-label-secondary);min-height:15px;}
.sa-metric-foot strong{color:var(--dsw-alias-label-primary);font-weight:600;}

.sa-grid{display:grid;gap:13px;margin-top:13px;}
.sa-grid-trend{grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);}
.sa-grid-production{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);}
.sa-grid-bottom{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);}
.sa-chart-wrap{width:100%;min-height:170px;display:flex;align-items:center;}
.sa-chart{width:100%;height:auto;display:block;overflow:visible;}
.sa-chart .sa-grid-line{stroke:var(--dsw-alias-border-l1);stroke-width:1;stroke-dasharray:3 4;}
.sa-chart .sa-axis{font-size:12px;font-weight:500;fill:var(--dsw-alias-label-secondary);}
.sa-chart .sa-trend-line{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.sa-chart .sa-trend-area{fill:var(--dsw-alias-brand-primary);opacity:.1;}
.sa-chart .sa-trend-dot{fill:var(--dsw-alias-bg-layer-1);stroke:var(--dsw-alias-brand-primary);stroke-width:1.7;}
.sa-chart .sa-bar{fill:var(--dsw-alias-brand-primary);opacity:.82;}
.sa-chart .sa-bar:hover{opacity:1;}
.sa-chart .sa-bar-value{font-size:11.5px;fill:var(--dsw-alias-label-secondary);}
.sa-rank-list{display:flex;flex-direction:column;gap:0;margin:0 -2px;}
.sa-rank-item{display:flex;gap:11px;padding:10px 2px;border-top:1px solid var(--dsw-alias-border-l1);align-items:flex-start;}
.sa-rank-item:first-child{border-top:0;padding-top:2px;}
.sa-rank-num{width:20px;height:20px;border-radius:6px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,transparent);color:var(--dsw-alias-brand-primary);font-size:11px;font-weight:700;display:grid;place-items:center;flex:none;margin-top:1px;font-variant-numeric:tabular-nums;}
.sa-rank-main{flex:1;min-width:0;}
.sa-rank-title{font-size:13px;font-weight:600;line-height:1.45;color:var(--dsw-alias-label-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-decoration:none;}
a.sa-rank-title:hover{color:var(--dsw-alias-brand-primary);}
.sa-rank-meta{margin-top:2px;font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sa-cite-pill{display:inline-flex;align-items:center;justify-content:center;padding:3px 7px;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);color:var(--dsw-alias-state-success-primary);font-size:11.5px;font-weight:700;font-variant-numeric:tabular-nums;flex:none;white-space:nowrap;line-height:1.3;}
.sa-card-footer{margin-top:11px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);display:flex;justify-content:space-between;align-items:center;gap:10px;}
.sa-tag-cloud{display:flex;flex-wrap:wrap;gap:6px;}
.sa-tag{display:inline-flex;align-items:center;padding:4px 9px;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,transparent);color:var(--dsw-alias-label-primary);font-size:11.5px;line-height:1.35;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);}
.sa-subblock{margin-top:14px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1);}
.sa-subblock-title{font-size:11.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 0 8px;}
.sa-mini-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:5px 0;font-size:12.5px;}
.sa-mini-row span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary);}
.sa-mini-row span:last-child{color:var(--dsw-alias-label-secondary);font-size:11.5px;flex:none;}
.sa-mini-edu{display:flex;gap:8px;padding:6px 0;align-items:flex-start;}
.sa-mini-edu-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-brand-primary);margin-top:5px;flex:none;}
.sa-mini-edu-title{font-size:12.5px;font-weight:600;line-height:1.4;}
.sa-mini-edu-sub{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-source-row{display:grid;grid-template-columns:92px minmax(0,1fr) 34px;gap:9px;align-items:center;padding:4px 0;font-size:12px;}
.sa-source-name{display:flex;align-items:center;gap:6px;min-width:0;color:var(--dsw-alias-label-secondary);}
.sa-source-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-brand-primary);flex:none;}
.sa-source-dot[data-source="openalex"]{background:var(--dsw-alias-state-success-primary);}
.sa-source-dot[data-source="orcid"]{background:var(--dsw-alias-state-warn-primary);}
.sa-source-dot[data-source="wos"]{background:var(--dsw-alias-brand-primary);}
.sa-source-dot[data-source="manual"]{background:var(--dsw-alias-state-idle-primary);}
.sa-source-dot[data-source="bibtex"],.sa-source-dot[data-source="ris"],.sa-source-dot[data-source="csv"]{background:var(--dsw-alias-state-idle-primary);}
.sa-source-bar{height:5px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);overflow:hidden;}
.sa-source-bar i{display:block;height:100%;border-radius:99px;background:var(--dsw-alias-brand-primary);opacity:.72;}
.sa-source-count{text-align:right;font-size:11.5px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
.sa-inline-stats{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px;}
.sa-inline-stat{display:flex;align-items:baseline;gap:4px;}
.sa-inline-stat b{font-size:14px;font-weight:700;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;}
.sa-inline-stat span{font-size:10.5px;color:var(--dsw-alias-label-secondary);}

.sa-onboard{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:34px;align-items:center;min-height:min(600px,calc(100vh - 170px));padding:34px 38px;border-radius:22px;border:1px solid var(--dsw-alias-border-l1);background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 56%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 6%,var(--dsw-alias-bg-layer-1)));position:relative;overflow:hidden;}
.sa-onboard::before{content:"";position:absolute;width:420px;height:420px;border-radius:50%;left:-220px;bottom:-260px;background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent),transparent 68%);pointer-events:none;}
.sa-onboard-copy{position:relative;z-index:1;min-width:0;}
.sa-onboard-title{margin:12px 0 12px;font-size:clamp(25px,3.1vw,37px);line-height:1.2;font-weight:700;letter-spacing:-.02em;max-width:560px;}
.sa-onboard-desc{font-size:13px;line-height:1.7;color:var(--dsw-alias-label-secondary);max-width:560px;}
.sa-onboard-list{list-style:none;margin:20px 0 0;padding:0;display:flex;flex-direction:column;gap:10px;}
.sa-onboard-list li{display:flex;align-items:flex-start;gap:8px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-primary);}
.sa-onboard-list .sa-icon{color:var(--dsw-alias-state-success-primary);margin-top:2px;}
.sa-onboard-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:25px;}
.sa-onboard-privacy{display:flex;align-items:flex-start;gap:7px;margin-top:17px;font-size:10.5px;line-height:1.5;color:var(--dsw-alias-label-secondary);max-width:540px;}
.sa-onboard-privacy .sa-icon{margin-top:2px;}
.sa-onboard-visual{position:relative;z-index:1;min-width:0;}
.sa-flow-board{position:relative;border-radius:20px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 88%,transparent);box-shadow:0 24px 60px color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent);padding:18px;transform:rotate(-1.2deg);}
.sa-flow-card-head{display:flex;align-items:center;gap:10px;padding:2px 2px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.sa-flow-avatar{width:40px;height:40px;border-radius:13px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 13%,transparent);color:var(--dsw-alias-brand-primary);display:grid;place-items:center;font-weight:700;font-size:16px;flex:none;}
.sa-flow-name{font-size:12.5px;font-weight:650;line-height:1.4;}
.sa-flow-role{font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-flow-chain{display:flex;flex-direction:column;gap:8px;margin:14px 0;}
.sa-flow-row{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:10px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);font-size:11px;line-height:1.35;}
.sa-flow-row .sa-flow-source{font-weight:700;color:var(--dsw-alias-label-primary);flex:none;min-width:72px;}
.sa-flow-row .sa-flow-desc{color:var(--dsw-alias-label-secondary);min-width:0;flex:1;}
.sa-flow-row .sa-badge{flex:none;}
.sa-flow-chart{border-radius:12px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-base) 55%,transparent);padding:12px 12px 10px;}
.sa-flow-chart-top{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:var(--dsw-alias-label-secondary);margin-bottom:4px;}
.sa-flow-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:9px;}
.sa-flow-mini-card{border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:9px 10px;}
.sa-flow-mini-label{font-size:9px;text-transform:uppercase;letter-spacing:.08em;color:var(--dsw-alias-label-secondary);font-weight:650;}
.sa-flow-mini-bar{height:4px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);margin-top:7px;overflow:hidden;}
.sa-flow-mini-bar i{display:block;height:100%;border-radius:99px;background:var(--dsw-alias-brand-primary);opacity:.75;}
.sa-flow-stamp{position:absolute;right:14px;bottom:-14px;display:inline-flex;align-items:center;gap:5px;padding:7px 10px;border-radius:9px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);box-shadow:0 8px 22px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);font-size:10px;font-weight:650;color:var(--dsw-alias-brand-primary);transform:rotate(2.4deg);}

.sa-timeline{display:flex;flex-direction:column;}
.sa-timeline-item{display:flex;gap:13px;padding:15px 0;border-top:1px solid var(--dsw-alias-border-l1);}
.sa-timeline-item:first-child{border-top:0;padding-top:2px;}
.sa-timeline-date{width:102px;flex:none;font-size:11px;line-height:1.45;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;padding-top:2px;}
.sa-timeline-rail{width:11px;flex:none;position:relative;display:flex;justify-content:center;}
.sa-timeline-rail::before{content:"";position:absolute;top:5px;bottom:-17px;width:1px;background:var(--dsw-alias-border-l1);}
.sa-timeline-item:last-child .sa-timeline-rail::before{display:none;}
.sa-timeline-dot{width:8px;height:8px;border-radius:50%;border:2px solid var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-1);margin-top:4px;position:relative;z-index:1;box-sizing:border-box;}
.sa-timeline-main{flex:1;min-width:0;}
.sa-timeline-title-row{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;}
.sa-timeline-title{font-size:12.5px;font-weight:650;line-height:1.45;}
.sa-timeline-sub{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:1.5;margin-top:2px;}
.sa-timeline-note{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);margin-top:5px;white-space:pre-line;}
.sa-item-actions{display:flex;align-items:center;gap:2px;flex:none;}
.sa-meta-line{display:flex;flex-wrap:wrap;align-items:center;gap:5px 8px;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:1.45;}
.sa-meta-sep{opacity:.45;}
.sa-profile-summary{display:flex;flex-direction:column;gap:15px;}
.sa-profile-block-title{font-size:10.5px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 0 8px;}
.sa-profile-kv{display:grid;grid-template-columns:112px minmax(0,1fr);gap:6px 14px;font-size:11.5px;line-height:1.55;}
.sa-profile-kv dt{color:var(--dsw-alias-label-secondary);margin:0;}
.sa-profile-kv dd{margin:0;word-break:break-word;}
.sa-profile-bio{font-size:12px;line-height:1.65;color:var(--dsw-alias-label-primary);white-space:pre-line;margin:0;}
.sa-profile-empty{padding:6px 0;color:var(--dsw-alias-label-secondary);font-size:11.5px;}

.sa-works-toolbar{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:12px;}
.sa-select-compact{min-height:34px;width:auto;min-width:120px;}
.sa-work-list{display:flex;flex-direction:column;gap:9px;}
.sa-work{display:flex;gap:18px;align-items:flex-start;justify-content:space-between;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:14px 16px;transition:border-color .15s ease,box-shadow .15s ease;}
.sa-work:hover{border-color:var(--dsw-alias-border-l2);box-shadow:0 6px 20px color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.sa-work-main{flex:1;min-width:0;}
.sa-work-title{margin:0;font-size:12.5px;font-weight:650;line-height:1.5;word-break:break-word;}
.sa-work-title a{color:inherit;text-decoration:none;}
.sa-work-title a:hover{color:var(--dsw-alias-brand-primary);text-decoration:underline;}
.sa-work-authors{margin-top:4px;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);}
.sa-work-meta{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin-top:5px;font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-work-meta em{font-style:italic;}
.sa-work-badges{margin-top:8px;}
.sa-work-side{display:flex;flex-direction:column;align-items:flex-end;gap:9px;flex:none;}
.sa-work-side .sa-cite-pill{font-size:11.5px;padding:4px 8px;}
.sa-pagination-note{font-size:10.5px;color:var(--dsw-alias-label-secondary);text-align:center;padding:12px 0 0;}

.sa-empty-panel{background:var(--dsw-alias-bg-layer-1);border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;padding:8px;}

.sa-connector-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;align-items:start;}
.sa-connector{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:17px 18px;min-width:0;}
.sa-connector-head{display:flex;align-items:flex-start;gap:10px;margin-bottom:9px;}
.sa-connector-mark{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);color:var(--dsw-alias-brand-primary);font-size:12px;font-weight:800;letter-spacing:.01em;}
.sa-connector:nth-child(2) .sa-connector-mark{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 11%,transparent);color:var(--dsw-alias-state-success-primary);}
.sa-connector:nth-child(3) .sa-connector-mark{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 12%,transparent);color:var(--dsw-alias-state-warn-primary);}
.sa-connector-title{margin:0;font-size:13px;font-weight:650;line-height:1.4;}
.sa-connector-desc{margin:2px 0 0;font-size:11.5px;line-height:1.55;color:var(--dsw-alias-label-secondary);}
.sa-connector-form{display:flex;flex-direction:column;gap:9px;margin-top:12px;}
.sa-input-row{display:flex;gap:8px;align-items:center;}
.sa-input-row .sa-input{flex:1;}
.sa-input-row .sa-select{width:100px;flex:none;}
.sa-field-row-label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);}
.sa-field-row-label .sa-field-hint{font-weight:400;}
.sa-connector-status{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:12px;padding-top:11px;border-top:1px solid var(--dsw-alias-border-l1);font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.sa-connector-status b{color:var(--dsw-alias-label-primary);font-weight:600;}
.sa-connector-note{margin-top:10px;}
.sa-connector-links{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px;}
.sa-connector-stack{display:flex;flex-direction:column;gap:13px;min-width:0;}
.sa-import-card{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}
.sa-import-copy{min-width:0;flex:1;}
.sa-data-card{display:flex;flex-direction:column;gap:12px;}
.sa-data-actions{display:flex;flex-wrap:wrap;gap:7px;}
.sa-file-input{display:none;}

.sa-seg-tabs{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:13px;}
.sa-seg-tabs .sa-seg-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:8px 12px;font-size:12px;border-radius:9px;}
.sa-seg-tabs .sa-seg-btn[aria-selected="true"]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 45%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-brand-primary);box-shadow:none;}
.sa-count{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 5px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);font-size:9.5px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.sa-seg-btn[aria-selected="true"] .sa-count{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent);color:var(--dsw-alias-brand-primary);}
.sa-achievement-list{display:flex;flex-direction:column;gap:8px;}
.sa-achievement{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:13px 15px;}
.sa-achievement-icon{width:31px;height:31px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 11%,transparent);color:var(--dsw-alias-state-warn-primary);flex:none;}
.sa-achievement-main{flex:1;min-width:0;}
.sa-achievement-title{font-size:12.5px;font-weight:650;line-height:1.45;}
.sa-achievement-sub{font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);margin-top:1px;}
.sa-achievement-note{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);margin-top:5px;white-space:pre-line;}
.sa-achievement-year{font-size:11px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:2px;}

.sa-modal-backdrop{position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;padding:22px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 42%,transparent);animation:sa-fade .12s ease;}
.sa-modal{width:min(720px,100%);max-height:90vh;display:flex;flex-direction:column;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);border-radius:17px;box-shadow:0 28px 90px color-mix(in srgb,var(--dsw-alias-label-primary) 30%,transparent);overflow:hidden;animation:sa-rise .16s ease;}
.sa-modal-wide{width:min(820px,100%);}
.sa-modal-narrow{width:min(480px,100%);}
.sa-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:18px 22px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);}
.sa-modal-title{margin:0;font-size:15px;font-weight:680;line-height:1.35;}
.sa-modal-sub{margin-top:3px;font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary);}
.sa-modal-body{padding:18px 22px 20px;overflow-y:auto;min-height:0;}
.sa-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 22px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);}
.sa-modal-foot-note{margin-right:auto;font-size:10.5px;color:var(--dsw-alias-label-secondary);}

.sa-import-area{display:flex;flex-direction:column;gap:10px;}
.sa-import-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}
.sa-import-toolbar .sa-select{width:auto;min-width:145px;}
.sa-import-status{margin-top:12px;padding:12px 13px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 55%,transparent);}
.sa-import-status-title{font-size:11.5px;font-weight:650;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.sa-import-preview{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:5px;}
.sa-import-preview li{font-size:11px;line-height:1.45;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

.sa-resume-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(270px,.72fr);gap:14px;align-items:start;}
.sa-resume-preview{min-width:0;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:13px;overflow:hidden;}
.sa-preview-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:11px;padding:0 2px;}
.sa-preview-title{font-size:12px;font-weight:650;display:flex;align-items:center;gap:6px;}
.sa-preview-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.sa-paper-doc{border-radius:9px;border:1px solid var(--dsw-alias-border-l1);overflow:hidden;max-height:990px;overflow-y:auto;}
.sa-paper-doc .rs-doc{padding:14px;}
.sa-paper-doc .rs-page{max-width:none;padding:42px 46px 48px;box-shadow:none;}
.sa-paper-frame{background:var(--dsw-alias-bg-base);padding:0;}
.sa-basics-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:28px;}
.sa-profile-columns{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:13px;margin-top:13px;align-items:start;}
.sa-resume-controls{display:flex;flex-direction:column;gap:12px;position:sticky;top:0;}
.sa-control-card{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:16px 17px;}
.sa-control-title{margin:0 0 10px;font-size:12.5px;font-weight:650;}
.sa-control-block{display:flex;flex-direction:column;gap:9px;margin-bottom:14px;}
.sa-control-block:last-child{margin-bottom:0;}
.sa-control-label{font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);display:flex;align-items:center;justify-content:space-between;gap:8px;}
.sa-control-label span{font-weight:400;}
.sa-generate-btns{display:flex;flex-direction:column;gap:7px;}
.sa-generate-btns .sa-btn{width:100%;justify-content:center;}
.sa-secondary-actions{display:flex;gap:7px;flex-wrap:wrap;}
.sa-secondary-actions .sa-btn{flex:1;min-width:120px;}
.sa-resume-tips{display:flex;flex-direction:column;gap:8px;margin-top:2px;}
.sa-resume-tips .sa-inline-note{margin:0;}
.sa-resume-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:460px;padding:40px;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1);gap:6px;}
.sa-resume-empty-title{font-size:14px;font-weight:650;}
.sa-resume-empty-desc{font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.6;max-width:380px;margin-bottom:8px;}

.sa-toast{position:fixed;left:50%;bottom:28px;z-index:5000;transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:min(560px,calc(100vw - 36px));padding:10px 14px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 14px 40px color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent);font-size:12px;line-height:1.45;animation:sa-toast .18s ease;}
.sa-toast[data-tone="success"]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,var(--dsw-alias-border-l1));}
.sa-toast[data-tone="success"] .sa-icon{color:var(--dsw-alias-state-success-primary);}
.sa-toast[data-tone="error"]{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 38%,var(--dsw-alias-border-l1));}
.sa-toast[data-tone="error"] .sa-icon{color:var(--dsw-alias-state-error-primary);}
.sa-toast[data-tone="info"] .sa-icon{color:var(--dsw-alias-brand-primary);}
.sa-center-state{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;gap:10px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12px;}
.sa-center-state-title{font-size:14px;font-weight:650;color:var(--dsw-alias-label-primary);}
.sa-center-state-desc{max-width:460px;line-height:1.6;}

@media (max-width:1040px){
  .sa-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .sa-hero{flex-direction:column;align-items:stretch;}
  .sa-hero-side{justify-content:space-between;}
  .sa-hero-actions{flex-direction:row;flex-wrap:wrap;}
  .sa-resume-layout{grid-template-columns:minmax(0,1fr);}
  .sa-resume-controls{position:static;order:-1;}
}
@media (max-width:900px){
  .sa-grid-trend,.sa-grid-production,.sa-grid-bottom,.sa-connector-grid,.sa-profile-columns,.sa-basics-grid{grid-template-columns:minmax(0,1fr);}
  .sa-onboard{grid-template-columns:minmax(0,1fr);gap:26px;padding:28px;min-height:0;}
  .sa-onboard-visual{max-width:580px;}
  .sa-flow-board{transform:none;}
  .sa-topbar{gap:12px;padding:0 14px;}
  .sa-brand-sub{display:none;}
  .sa-body{padding:20px 16px 44px;}
}
@media (max-width:720px){
  .sa-brand-text{display:none;}
  .sa-tabs{justify-content:flex-start;}
  .sa-top-status .sa-status-text,.sa-local-chip{display:none;}
  .sa-hero{padding:19px;}
  .sa-hero-main{align-items:flex-start;gap:14px;}
  .sa-avatar{width:54px;height:54px;border-radius:17px;font-size:22px;}
  .sa-hero-name{font-size:21px;}
  .sa-hero-side{flex-wrap:wrap;}
  .sa-work{flex-direction:column;gap:9px;}
  .sa-work-side{flex-direction:row;align-items:center;justify-content:space-between;width:100%;}
  .sa-timeline-date{width:78px;font-size:10.5px;}
  .sa-timeline-item{gap:9px;}
  .sa-form-grid{grid-template-columns:minmax(0,1fr);}
  .sa-modal-backdrop{padding:12px;align-items:flex-end;}
  .sa-modal{max-height:94vh;border-radius:16px 16px 12px 12px;}
  .sa-modal-head,.sa-modal-body,.sa-modal-foot{padding-left:17px;padding-right:17px;}
  .sa-paper-doc .rs-page{padding:28px 22px 34px;}
  .sa-page-title{font-size:21px;}
  .sa-profile-kv{grid-template-columns:88px minmax(0,1fr);}
}
@media (max-width:520px){
  .sa-metric-grid{grid-template-columns:minmax(0,1fr);}
  .sa-hero-actions{flex-direction:column;align-items:stretch;}
  .sa-progress-copy{display:none;}
  .sa-onboard{padding:22px 18px;}
  .sa-onboard-title{font-size:25px;}
  .sa-flow-mini{grid-template-columns:minmax(0,1fr);}
  .sa-source-row{grid-template-columns:80px minmax(0,1fr) 28px;}
  .sa-data-actions .sa-btn{flex:1;}
}
`

    /* ------------------------------------------------------------------ */
    /* Icons and primitives                                                */
    /* ------------------------------------------------------------------ */

    const { useState, useEffect, useMemo, useRef, useCallback } = React
    const h = React.createElement

    const ICONS = {
      grid: [['path', { d: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' }]],
      user: [['path', { d: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' }], ['circle', { cx: 12, cy: 7, r: 4 }]],
      book: [['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }], ['path', { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' }]],
      award: [['circle', { cx: 12, cy: 8, r: 6 }], ['path', { d: 'M8.21 13.89 7 23l5-3 5 3-1.21-9.12' }]],
      plug: [['path', { d: 'M12 22v-5' }], ['path', { d: 'M9 8V2M15 8V2' }], ['path', { d: 'M18 8v5a6 6 0 0 1-12 0V8z' }]],
      file: [['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }], ['path', { d: 'M14 2v6h6M16 13H8M16 17H8M10 9H8' }]],
      plus: [['path', { d: 'M12 5v14M5 12h14' }]],
      upload: [['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }], ['path', { d: 'M17 8l-5-5-5 5M12 3v12' }]],
      download: [['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }], ['path', { d: 'M7 10l5 5 5-5M12 15V3' }]],
      refresh: [['path', { d: 'M23 4v6h-6M1 20v-6h6' }], ['path', { d: 'M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15' }]],
      trash: [['path', { d: 'M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }]],
      edit: [['path', { d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' }], ['path', { d: 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' }]],
      search: [['circle', { cx: 11, cy: 11, r: 8 }], ['path', { d: 'M21 21l-4.35-4.35' }]],
      external: [['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }], ['path', { d: 'M15 3h6v6M10 14 21 3' }]],
      check: [['path', { d: 'M20 6 9 17l-5-5' }]],
      x: [['path', { d: 'M18 6 6 18M6 6l12 12' }]],
      arrowRight: [['path', { d: 'M5 12h14M12 5l7 7-7 7' }]],
      printer: [['path', { d: 'M6 9V2h12v7' }], ['path', { d: 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }], ['path', { d: 'M6 14h12v8H6z' }]],
      alert: [['path', { d: 'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z' }], ['path', { d: 'M12 9v4M12 17h.01' }]],
      info: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 16v-4M12 8h.01' }]],
      chart: [['path', { d: 'M3 3v18h18' }], ['path', { d: 'M18 17V9M13 17V5M8 17v-3' }]],
      clock: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 6v6l4 2' }]],
      link: [['path', { d: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' }], ['path', { d: 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' }]],
      key: [['path', { d: 'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4' }]],
      sparkles: [['path', { d: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z' }], ['path', { d: 'M19 16v4M17 18h4' }]],
      graduation: [['path', { d: 'M22 10 12 5 2 10l10 5 10-5z' }], ['path', { d: 'M6 12v5c3 2 9 2 12 0v-5' }]],
      briefcase: [['path', { d: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z' }], ['path', { d: 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' }]],
      folder: [['path', { d: 'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' }]],
      users: [['path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }], ['circle', { cx: 9, cy: 7, r: 4 }], ['path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' }]],
      shield: [['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }], ['path', { d: 'M9 12l2 2 4-4' }]],
      trends: [['path', { d: 'M23 6l-9.5 9.5-5-5L1 18' }], ['path', { d: 'M17 6h6v6' }]],
      globe: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' }]],
      save: [['path', { d: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z' }], ['path', { d: 'M17 21v-8H7v8M7 3v5h8' }]],
    }

    function Icon(props) {
      const data = ICONS[props.name] || ICONS.info
      return h('svg', {
        className: cls('sa-icon', props.className),
        width: props.size || 16,
        height: props.size || 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: props.strokeWidth || 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      }, data.map((item, index) => h(item[0], { key: index, ...item[1] })))
    }

    function BrandMark(props) {
      const size = props.size || 31
      return h('svg', { width: size, height: size, viewBox: '0 0 64 64', role: 'img', 'aria-label': 'Scholar Atlas' },
        h('defs', null,
          h('linearGradient', { id: 'sa-brand-bg', x1: 8, y1: 4, x2: 56, y2: 60, gradientUnits: 'userSpaceOnUse' },
            h('stop', { stopColor: '#18344f' }), h('stop', { offset: 1, stopColor: '#0d6a68' })),
        ),
        h('rect', { width: 64, height: 64, rx: 15, fill: 'url(#sa-brand-bg)' }),
        h('path', { d: 'M14 42.5c7-1.7 12.7-.4 18 3.8 5.3-4.2 11-5.5 18-3.8V20c-7-1.5-12.8-.2-18 4-5.2-4.2-11-5.5-18-4v22.5Z', fill: 'none', stroke: '#f3faf8', strokeWidth: 2.1, strokeLinejoin: 'round' }),
        h('path', { d: 'M32 24v22.2', stroke: '#f3faf8', strokeWidth: 2.1 }),
        h('path', { d: 'M20 37.5v-4.2M24.5 37.5v-6.8M29 37.5v-3.1', stroke: '#7fe0d4', strokeWidth: 2.3, strokeLinecap: 'round' }),
        h('path', { d: 'M37.5 37.5v-5M42 37.5v-8.3M46.5 37.5v-3.7', stroke: '#f4c76b', strokeWidth: 2.3, strokeLinecap: 'round' }),
        h('circle', { cx: 48, cy: 12, r: 3.2, fill: '#f4c76b' }),
      )
    }

    function SidebarIcon(props) {
      const size = (props && props.size) || 18
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      },
        h('path', { d: 'M3 5.5c3.4-.8 6.3-.2 9 2 2.7-2.2 5.6-2.8 9-2v12.8c-3.4-.8-6.3-.2-9 2-2.7-2.2-5.6-2.8-9-2z' }),
        h('path', { d: 'M12 7.5v12.8' }),
        h('path', { d: 'M6.5 14.5v-2M9.5 14.5v-3.7M14.5 14.5v-2.6M17.5 14.5v-4.4' }),
      )
    }

    function cls() {
      return Array.prototype.slice.call(arguments).filter(Boolean).join(' ')
    }
    function Btn(props) {
      const { children, icon, variant, size, busy, className, ...rest } = props
      const iconSize = size === 'sm' ? 13 : 15
      return h('button', {
        type: rest.type || 'button',
        ...rest,
        className: cls('sa-btn', variant && `sa-btn-${variant}`, size && `sa-btn-${size}`, !children && 'sa-btn-icon', className),
        disabled: rest.disabled || busy,
        'aria-busy': busy ? 'true' : undefined,
      }, busy ? h('span', { className: 'sa-spinner' }) : (icon ? h(Icon, { name: icon, size: iconSize }) : null), children ? h('span', null, children) : null)
    }
    function SourceBadge({ source, t, demo }) {
      const key = `works.source.${source}`
      const label = t(key)
      return h('span', { className: 'sa-badge', 'data-source': source }, h('span', { className: 'sa-badge-dot' }), label === key ? source : label)
    }
    function Badge({ children, source }) {
      return h('span', { className: 'sa-badge', 'data-source': source }, source ? h('span', { className: 'sa-badge-dot' }) : null, children)
    }
    function EmptyState({ icon, title, desc, children }) {
      return h('div', { className: 'sa-empty' },
        icon ? h('span', { className: 'sa-empty-icon' }, h(Icon, { name: icon, size: 18 })) : null,
        h('div', { className: 'sa-empty-title' }, title),
        desc ? h('div', { className: 'sa-empty-desc' }, desc) : null,
        children || null,
      )
    }
    function PageHead({ title, subtitle, children }) {
      return h('div', { className: 'sa-page-head' },
        h('div', null, h('h1', { className: 'sa-page-title' }, title), subtitle ? h('div', { className: 'sa-page-sub' }, subtitle) : null),
        children ? h('div', { className: 'sa-actions' }, children) : null,
      )
    }
    function SectionHead({ title, subtitle, children }) {
      return h('div', { className: 'sa-section-head' },
        h('div', null, h('h2', { className: 'sa-section-title' }, title), subtitle ? h('div', { className: 'sa-section-sub' }, subtitle) : null),
        children ? h('div', { className: 'sa-section-actions' }, children) : null,
      )
    }
    function Toast({ toast }) {
      if (!toast) return null
      return h('div', { className: 'sa-toast', 'data-tone': toast.tone || 'info', role: 'status', 'aria-live': 'polite' },
        h(Icon, { name: toast.tone === 'error' ? 'alert' : toast.tone === 'success' ? 'check' : 'info', size: 15 }),
        h('span', null, toast.message),
      )
    }
    function Modal({ title, subtitle, onClose, children, footer, wide, narrow, footerNote, t }) {
      const panelRef = useRef(null)
      const closeRef = useRef(onClose)
      closeRef.current = onClose
      useEffect(() => {
        function onKey(event) {
          if (event.key === 'Escape') { event.preventDefault(); closeRef.current() }
        }
        document.addEventListener('keydown', onKey)
        const focusable = panelRef.current && panelRef.current.querySelector('input:not([type=hidden]),select,textarea,button')
        if (focusable) {
          try { focusable.focus({ preventScroll: true }) } catch (err) { /* ignore */ }
        }
        return () => document.removeEventListener('keydown', onKey)
      }, [])
      return h('div', {
        className: 'sa-modal-backdrop',
        onMouseDown(event) { if (event.target === event.currentTarget) onClose() },
      },
        h('div', { className: cls('sa-modal', wide && 'sa-modal-wide', narrow && 'sa-modal-narrow'), role: 'dialog', 'aria-modal': 'true', 'aria-label': title, ref: panelRef },
          h('div', { className: 'sa-modal-head' },
            h('div', null, h('h2', { className: 'sa-modal-title' }, title), subtitle ? h('div', { className: 'sa-modal-sub' }, subtitle) : null),
            h(Btn, { variant: 'ghost', size: 'sm', icon: 'x', onClick: onClose, 'aria-label': t('common.close'), title: t('common.close'), className: 'sa-btn-icon' }),
          ),
          h('div', { className: 'sa-modal-body' }, children),
          footer ? h('div', { className: 'sa-modal-foot' }, footerNote ? h('span', { className: 'sa-modal-foot-note' }, footerNote) : null, footer) : null,
        ),
      )
    }

    function safeHttpUrl(value) {
      const v = txt(value)
      if (!/^https?:\/\//i.test(v)) return ''
      return v
    }
    function safeOrcidUrl(value) {
      const v = normalizeOrcidLocal(value)
      return /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(v) ? `https://orcid.org/${v}` : ''
    }
    function compactNumber(value) {
      const n = Number(value) || 0
      if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, '')}M`
      if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`
      return String(Math.round(n))
    }
    function metricSourceLabel(source, t) {
      const value = txt(source)
      if (!value) return ''
      if (value === 'OpenAlex' || value === 'openalex') return 'OpenAlex'
      if (value === '示例数据' || value === 'Sample data') return t('works.source.demo')
      if (value === 'works') return t('works.title')
      return value
    }
    function errorMessage(error, t) {
      const code = error && error.code
      if (code === 'NETWORK') return t('conn.error.network')
      if (code) {
        const key = `conn.error.${code}`
        const translated = t(key)
        if (translated !== key) return translated
      }
      return (error && error.message) || t('conn.error.generic')
    }

    function Sparkline(props) {
      const values = (props.values || []).map((v) => Number(v) || 0)
      if (values.length < 2) return null
      const width = props.width || 96
      const height = props.height || 30
      const max = Math.max.apply(null, values)
      const min = Math.min.apply(null, values)
      const span = max - min || 1
      const points = values.map((value, index) => {
        const x = 2 + (index / (values.length - 1)) * (width - 4)
        const y = height - 3 - ((value - min) / span) * (height - 6)
        return `${x.toFixed(1)},${y.toFixed(1)}`
      }).join(' ')
      return h('svg', { className: 'sa-chart', width, height, viewBox: `0 0 ${width} ${height}`, 'aria-hidden': true, style: { width, height, flex: 'none' } },
        h('polyline', { points, fill: 'none', stroke: 'var(--dsw-alias-brand-primary)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: .8 }),
      )
    }

    /* ------------------------------------------------------------------ */
    /* Charts                                                              */
    /* ------------------------------------------------------------------ */

    function expandYearRows(rows) {
      const clean = (rows || []).filter((row) => Number(row && row.year) > 1900).slice().sort((a, b) => a.year - b.year)
      if (!clean.length) return []
      const map = new Map(clean.map((row) => [Number(row.year), row]))
      const min = clean[0].year
      const max = clean[clean.length - 1].year
      const out = []
      for (let year = min; year <= max; year += 1) {
        const row = map.get(year)
        out.push({ year, works: row ? Number(row.works) || 0 : 0, citations: row ? Number(row.citations) || 0 : 0 })
      }
      return out.slice(-10)
    }
    function CitationChart({ rows, t }) {
      const data = useMemo(() => expandYearRows(rows), [rows])
      if (!data.length || data.every((row) => !row.citations)) {
        return h('div', { className: 'sa-empty', style: { padding: '34px 12px' } }, h(Icon, { name: 'trends', size: 22 }), h('div', { className: 'sa-empty-title' }, t('dash.trend.empty')))
      }
      const W = 640, H = 244, left = 48, right = 18, top = 20, bottom = 36
      const plotW = W - left - right, plotH = H - top - bottom
      const max = Math.max.apply(null, data.map((row) => row.citations)) || 1
      const stepX = data.length > 1 ? plotW / (data.length - 1) : 0
      const points = data.map((row, index) => ({
        x: data.length > 1 ? left + index * stepX : left + plotW / 2,
        y: top + plotH - (row.citations / max) * plotH,
        row,
      }))
      const line = points.map((p, index) => `${index ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
      const area = `${line} L${points[points.length - 1].x.toFixed(1)} ${(top + plotH).toFixed(1)} L${points[0].x.toFixed(1)} ${(top + plotH).toFixed(1)} Z`
      const ticks = [0, max / 2, max]
      const labelEvery = Math.max(1, Math.ceil(data.length / 5))
      const aria = data.map((row) => `${row.year}: ${row.citations}`).join(', ')
      return h('svg', { className: 'sa-chart', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${t('dash.trend.title')}: ${aria}` },
        ticks.map((tick, index) => {
          const y = top + plotH - (tick / max) * plotH
          return h('g', { key: index },
            h('line', { className: 'sa-grid-line', x1: left, x2: W - right, y1: y, y2: y }),
            h('text', { className: 'sa-axis', x: left - 9, y: y + 4, textAnchor: 'end' }, compactNumber(tick)),
          )
        }),
        h('path', { className: 'sa-trend-area', d: area }),
        h('path', { className: 'sa-trend-line', d: line }),
        points.map((point, index) => h('g', { key: point.row.year },
          h('circle', { className: 'sa-trend-dot', cx: point.x, cy: point.y, r: 3.1 },
            h('title', null, `${point.row.year} · ${point.row.citations}`)),
          (index % labelEvery === 0 || index === points.length - 1) && (index === points.length - 1 || (points.length - 1 - index) >= Math.ceil(labelEvery / 2))
            ? h('text', { className: 'sa-axis', x: point.x, y: H - 10, textAnchor: 'middle' }, String(point.row.year))
            : null,
        )),
      )
    }
    function BarsChart({ rows, t }) {
      const data = useMemo(() => expandYearRows(rows).slice(-8), [rows])
      if (!data.length || data.every((row) => !row.works)) {
        return h('div', { className: 'sa-empty', style: { padding: '34px 12px' } }, h(Icon, { name: 'chart', size: 22 }), h('div', { className: 'sa-empty-title' }, t('dash.bar.empty')))
      }
      const W = 640, H = 236, left = 38, right = 14, top = 24, bottom = 34
      const plotW = W - left - right, plotH = H - top - bottom
      const max = Math.max.apply(null, data.map((row) => row.works)) || 1
      const slot = plotW / data.length
      const barW = Math.min(38, slot * .55)
      const aria = data.map((row) => `${row.year}: ${row.works}`).join(', ')
      return h('svg', { className: 'sa-chart', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${t('dash.bar.title')}: ${aria}` },
        [0, max].map((tick, index) => {
          const y = top + plotH - (tick / max) * plotH
          return h('g', { key: index },
            h('line', { className: 'sa-grid-line', x1: left, x2: W - right, y1: y, y2: y }),
            h('text', { className: 'sa-axis', x: left - 9, y: y + 4, textAnchor: 'end' }, String(tick)),
          )
        }),
        data.map((row, index) => {
          const value = row.works
          const hgt = (value / max) * plotH
          const x = left + index * slot + (slot - barW) / 2
          const y = top + plotH - hgt
          return h('g', { key: row.year },
            h('rect', { className: 'sa-bar', x, y, width: barW, height: Math.max(2, hgt), rx: 3 },
              h('title', null, `${row.year} · ${value}`)),
            value > 0 && data.length <= 8 ? h('text', { className: 'sa-axis', x: x + barW / 2, y: Math.max(14, y - 6), textAnchor: 'middle' }, String(value)) : null,
            h('text', { className: 'sa-axis', x: x + barW / 2, y: H - 10, textAnchor: 'middle' }, String(row.year)),
          )
        }),
      )
    }

    /* ------------------------------------------------------------------ */
    /* Forms and modals                                                    */
    /* ------------------------------------------------------------------ */

    function fieldSpecs(kind) {
      if (kind === 'education') return [
        { key: 'degree', label: 'profile.field.degree' }, { key: 'degreeEn', label: 'profile.field.degreeEn', placeholder: 'profile.placeholder.en' },
        { key: 'school', label: 'profile.field.school' }, { key: 'schoolEn', label: 'profile.field.schoolEn', placeholder: 'profile.placeholder.en' },
        { key: 'major', label: 'profile.field.major' }, { key: 'majorEn', label: 'profile.field.majorEn', placeholder: 'profile.placeholder.en' },
        { key: 'location', label: 'profile.field.locationShort' }, { key: 'gpa', label: 'profile.field.gpa' },
        { key: 'start', label: 'profile.field.start', placeholder: 'profile.placeholder.startEnd' }, { key: 'end', label: 'profile.field.end', placeholder: 'profile.placeholder.startEnd' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'appointment') return [
        { key: 'position', label: 'profile.field.position' }, { key: 'positionEn', label: 'profile.field.positionEn', placeholder: 'profile.placeholder.en' },
        { key: 'organization', label: 'profile.field.organization' }, { key: 'organizationEn', label: 'profile.field.organizationEn', placeholder: 'profile.placeholder.en' },
        { key: 'location', label: 'profile.field.locationShort' },
        { key: 'start', label: 'profile.field.start', placeholder: 'profile.placeholder.startEnd' }, { key: 'end', label: 'profile.field.end', placeholder: 'profile.placeholder.startEnd' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'achievement') return [
        { key: 'category', label: 'profile.field.category', type: 'select', options: ['award', 'honor', 'patent', 'editorial', 'other'], optionPrefix: 'ach.category.' },
        { key: 'year', label: 'profile.field.year', placeholder: 'profile.placeholder.year' },
        { key: 'title', label: 'profile.field.titleShort' }, { key: 'titleEn', label: 'profile.field.titleShortEn', placeholder: 'profile.placeholder.en' },
        { key: 'issuer', label: 'profile.field.issuer' }, { key: 'issuerEn', label: 'profile.field.issuerEn', placeholder: 'profile.placeholder.en' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'project') return [
        { key: 'title', label: 'profile.field.titleShort' }, { key: 'titleEn', label: 'profile.field.titleShortEn', placeholder: 'profile.placeholder.en' },
        { key: 'funder', label: 'profile.field.funder' }, { key: 'funderEn', label: 'profile.field.funderEn', placeholder: 'profile.placeholder.en' },
        { key: 'role', label: 'profile.field.role' }, { key: 'roleEn', label: 'profile.field.roleEn', placeholder: 'profile.placeholder.en' },
        { key: 'start', label: 'profile.field.start', placeholder: 'profile.placeholder.startEnd' }, { key: 'end', label: 'profile.field.end', placeholder: 'profile.placeholder.startEnd' },
        { key: 'amount', label: 'profile.field.amount' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'service') return [
        { key: 'title', label: 'profile.field.titleShort' }, { key: 'titleEn', label: 'profile.field.titleShortEn', placeholder: 'profile.placeholder.en' },
        { key: 'organization', label: 'profile.field.organization' }, { key: 'organizationEn', label: 'profile.field.organizationEn', placeholder: 'profile.placeholder.en' },
        { key: 'year', label: 'profile.field.year', placeholder: 'profile.placeholder.year' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'work') return [
        { key: 'title', label: 'works.field.title', wide: true, required: true },
        { key: 'authors', label: 'works.field.authors', type: 'tags', wide: true, placeholder: 'profile.placeholder.tags' },
        { key: 'venue', label: 'works.field.venue' },
        { key: 'year', label: 'works.field.year', type: 'number' },
        { key: 'type', label: 'works.field.type', type: 'select', options: WORK_TYPES, optionPrefix: 'works.type.' },
        { key: 'citations', label: 'works.field.citations', type: 'number' },
        { key: 'doi', label: 'works.field.doi' }, { key: 'url', label: 'works.field.url' },
        { key: 'note', label: 'works.field.note', wide: true },
      ]
      return []
    }
    function formTitle(kind, isNew, t) {
      const map = {
        education: isNew ? 'profile.modal.addEducation' : 'profile.modal.editEducation',
        appointment: isNew ? 'profile.modal.addAppointment' : 'profile.modal.editAppointment',
        achievement: isNew ? 'ach.modal.addAward' : 'ach.modal.editAward',
        project: isNew ? 'ach.modal.addProject' : 'ach.modal.editProject',
        service: isNew ? 'ach.modal.addService' : 'ach.modal.editService',
        work: isNew ? 'works.modal.add' : 'works.modal.edit',
      }
      return t(map[kind])
    }
    function defaultsFor(kind) {
      if (kind === 'work') return { type: 'article', citations: 0, sources: ['manual'], authors: [], sourceIds: {}, url: '', doi: '', venue: '', year: '', title: '', note: '', id: newId('work') }
      if (kind === 'achievement') return { id: newId('award'), category: 'award', title: '', titleEn: '', issuer: '', issuerEn: '', year: '', note: '', noteEn: '' }
      if (kind === 'project') return { id: newId('proj'), title: '', titleEn: '', funder: '', funderEn: '', role: '', roleEn: '', start: '', end: '', amount: '', note: '', noteEn: '' }
      if (kind === 'service') return { id: newId('svc'), title: '', titleEn: '', organization: '', organizationEn: '', year: '', note: '', noteEn: '' }
      if (kind === 'appointment') return { id: newId('appt'), position: '', positionEn: '', organization: '', organizationEn: '', location: '', start: '', end: '', note: '', noteEn: '', source: '' }
      return { id: newId('edu'), degree: '', degreeEn: '', school: '', schoolEn: '', major: '', majorEn: '', location: '', start: '', end: '', gpa: '', note: '', noteEn: '', source: '' }
    }
    function toFormValues(specs, item) {
      const out = {}
      for (const spec of specs) {
        const value = item ? item[spec.key] : ''
        out[spec.key] = Array.isArray(value) ? value.join('; ') : (value === null || value === undefined ? '' : String(value))
      }
      return out
    }
    function FormField({ spec, value, onChange, t, autoFocus }) {
      const label = t(spec.label)
      const placeholder = spec.placeholder ? t(spec.placeholder) : ''
      const common = {
        id: `sa-field-${spec.key}`,
        className: spec.type === 'textarea' ? 'sa-textarea' : spec.type === 'select' ? 'sa-select' : 'sa-input',
        value: value === undefined || value === null ? '' : value,
        placeholder,
        autoFocus: !!autoFocus,
        'aria-label': label,
      }
      if (spec.type === 'number') {
        common.type = 'number'
        common.min = '0'
        common.step = '1'
      }
      let control
      if (spec.type === 'textarea') {
        control = h('textarea', { ...common, rows: 3, onChange(event) { onChange(spec.key, event.target.value) } })
      } else if (spec.type === 'select') {
        control = h('select', { ...common, onChange(event) { onChange(spec.key, event.target.value) } },
          spec.options.map((option) => h('option', { key: option, value: option }, spec.optionPrefix ? t(`${spec.optionPrefix}${option}`) : option)))
      } else {
        control = h('input', { ...common, type: 'text', onChange(event) { onChange(spec.key, event.target.value) } })
      }
      return h('label', { className: cls('sa-field', spec.wide && 'sa-field-wide'), htmlFor: common.id },
        h('span', { className: 'sa-field-label' }, label),
        control,
        spec.hint ? h('span', { className: 'sa-field-hint' }, spec.hint) : null,
      )
    }
    function ItemFormModal({ kind, item, isNew, onClose, onSave, t, titleKey }) {
      const specs = useMemo(() => fieldSpecs(kind), [kind])
      const [values, setValues] = useState(() => toFormValues(specs, item || defaultsFor(kind)))
      const [error, setError] = useState('')
      const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }))
      function submit(event) {
        event.preventDefault()
        for (const spec of specs) {
          if (spec.required && !txt(values[spec.key])) {
            setError(t('common.required'))
            return
          }
        }
        const next = { ...(item || defaultsFor(kind)) }
        for (const spec of specs) {
          if (spec.type === 'tags') next[spec.key] = splitTags(values[spec.key])
          else if (spec.type === 'number') next[spec.key] = values[spec.key] === '' ? 0 : Math.max(0, Math.round(num(values[spec.key], 0)))
          else next[spec.key] = values[spec.key]
        }
        if (kind === 'work') {
          if (!next.id) next.id = newId('work')
          if (!Array.isArray(next.sources) || !next.sources.length) next.sources = ['manual']
          if (!isNew && item && item.sources && !next.sources.length) next.sources = item.sources
        }
        onSave(next)
      }
      const title = titleKey ? t(titleKey) : formTitle(kind, isNew, t)
      return h(Modal, {
        title, t,
        onClose,
        footer: [
          h(Btn, { key: 'cancel', onClick: onClose }, t('common.cancel')),
          h(Btn, { key: 'save', type: 'submit', variant: 'primary', icon: 'check', form: 'sa-item-form' }, t('common.save')),
        ],
      },
        h('form', { id: 'sa-item-form', onSubmit: submit, noValidate: true },
          h('div', { className: 'sa-form-grid' }, specs.map((spec, index) => h(FormField, {
            key: spec.key, spec, value: values[spec.key], onChange: setField, t, autoFocus: index === 0,
          }))),
          error ? h('div', { className: 'sa-inline-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), error) : null,
        ),
      )
    }

    const BASIC_FORM_SECTIONS = [
      {
        titleKey: 'profile.basics.identity',
        fields: [
          { key: 'name', label: 'profile.field.name' }, { key: 'nameEn', label: 'profile.field.nameEn' },
          { key: 'title', label: 'profile.field.title' }, { key: 'titleEn', label: 'profile.field.titleEn' },
          { key: 'affiliation', label: 'profile.field.affiliation' }, { key: 'affiliationEn', label: 'profile.field.affiliationEn' },
          { key: 'location', label: 'profile.field.location' }, { key: 'locationEn', label: 'profile.field.locationEn' },
        ],
      },
      {
        titleKey: 'profile.basics.contact',
        fields: [
          { key: 'email', label: 'profile.field.email' }, { key: 'phone', label: 'profile.field.phone' },
          { key: 'homepage', label: 'profile.field.homepage' }, { key: 'orcid', label: 'profile.field.orcid', placeholder: 'conn.orcid.placeholder' },
          { key: 'wosId', label: 'profile.field.wosId' }, { key: 'researchGate', label: 'profile.field.researchGate' },
          { key: 'googleScholar', label: 'profile.field.googleScholar' }, { key: 'linkedin', label: 'profile.field.linkedin' },
        ],
      },
      {
        titleKey: 'profile.basics.research',
        fields: [
          { key: 'interests', label: 'profile.field.interests', type: 'tags', wide: true, placeholder: 'profile.placeholder.tags' },
          { key: 'interestsEn', label: 'profile.field.interestsEn', type: 'tags', wide: true, placeholder: 'profile.placeholder.tags' },
          { key: 'bio', label: 'profile.field.bio', type: 'textarea', wide: true },
          { key: 'bioEn', label: 'profile.field.bioEn', type: 'textarea', wide: true },
        ],
      },
    ]
    function BasicsFormModal({ basics, onClose, onSave, t }) {
      const allSpecs = useMemo(() => BASIC_FORM_SECTIONS.reduce((list, section) => list.concat(section.fields), []), [])
      const [values, setValues] = useState(() => {
        const initial = toFormValues(allSpecs, basics || {})
        // In this form, interests use tags; toFormValues already joined the arrays.
        return initial
      })
      const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }))
      function submit(event) {
        event.preventDefault()
        const next = {}
        for (const spec of allSpecs) {
          if (spec.type === 'tags') next[spec.key] = splitTags(values[spec.key])
          else next[spec.key] = values[spec.key]
        }
        onSave(next)
      }
      return h(Modal, {
        title: t('profile.modal.editBasics'), wide: true, onClose, t,
        footer: [
          h(Btn, { key: 'cancel', onClick: onClose }, t('common.cancel')),
          h(Btn, { key: 'save', type: 'submit', variant: 'primary', icon: 'check', form: 'sa-basics-form' }, t('common.save')),
        ],
      },
        h('form', { id: 'sa-basics-form', onSubmit: submit },
          BASIC_FORM_SECTIONS.map((section, sectionIndex) => h('div', { className: 'sa-form-section', key: section.titleKey },
            h('div', { className: 'sa-form-section-title' }, t(section.titleKey)),
            h('div', { className: 'sa-form-grid' }, section.fields.map((spec, index) => h(FormField, {
              key: spec.key, spec, value: values[spec.key], onChange: setField, t, autoFocus: sectionIndex === 0 && index === 0,
            }))),
          )),
        ),
      )
    }

    function Onboarding({ t, onConnect, onDemo, onManual }) {
      return h('div', { className: 'sa-onboard' },
        h('div', { className: 'sa-onboard-copy' },
          h('div', { className: 'sa-eyebrow' }, t('dash.onboarding.eyebrow')),
          h('h1', { className: 'sa-onboard-title' }, t('dash.onboarding.title')),
          h('p', { className: 'sa-onboard-desc' }, t('dash.onboarding.desc')),
          h('ul', { className: 'sa-onboard-list' },
            ['dash.onboarding.f1', 'dash.onboarding.f2', 'dash.onboarding.f3'].map((key) => h('li', { key },
              h(Icon, { name: 'check', size: 15 }), h('span', null, t(key)),
            )),
          ),
          h('div', { className: 'sa-onboard-actions' },
            h(Btn, { variant: 'primary', size: 'lg', icon: 'plug', onClick: onConnect }, t('dash.onboarding.connect')),
            h(Btn, { variant: 'secondary', size: 'lg', icon: 'sparkles', onClick: onDemo }, t('dash.onboarding.demo')),
            h(Btn, { variant: 'ghost', size: 'lg', icon: 'edit', onClick: onManual }, t('dash.onboarding.manual')),
          ),
          h('div', { className: 'sa-onboard-privacy' }, h(Icon, { name: 'shield', size: 14 }), h('span', null, t('dash.onboarding.privacy'))),
        ),
        h('div', { className: 'sa-onboard-visual' },
          h('div', { className: 'sa-flow-board' },
            h('div', { className: 'sa-flow-card-head' },
              h('div', { className: 'sa-flow-avatar' }, h(Icon, { name: 'graduation', size: 20 })),
              h('div', null,
                h('div', { className: 'sa-flow-name' }, t('app.name')),
                h('div', { className: 'sa-flow-role' }, t('app.tagline')),
              ),
              h('span', { className: 'sa-badge', style: { marginLeft: 'auto' }, 'data-source': 'demo' }, h('span', { className: 'sa-badge-dot' }), 'ORCID + OpenAlex'),
            ),
            h('div', { className: 'sa-flow-chain' },
              [['ORCID', 'connector-desc-orcid'], ['Web of Science', 'connector-desc-wos'], ['ResearchGate', 'connector-desc-rg']].map(([name]) => h('div', { className: 'sa-flow-row', key: name },
                h('span', { className: 'sa-flow-source' }, name),
                h('span', { className: 'sa-flow-desc' }, name === 'ORCID' ? 'Works · Education · Citations' : name === 'Web of Science' ? 'Search · BibTeX / RIS / CSV' : 'Profile link · Import'),
                h('span', { className: 'sa-badge' }, h(Icon, { name: 'check', size: 10 })),
              )),
            ),
            h('div', { className: 'sa-flow-chart' },
              h('div', { className: 'sa-flow-chart-top' }, h('span', null, t('dash.trend.title')), h('span', null, t('dash.trend.sub'))),
              h('svg', { className: 'sa-chart', viewBox: '0 0 480 108', role: 'img', 'aria-label': t('dash.trend.title') },
                h('line', { className: 'sa-grid-line', x1: 8, x2: 472, y1: 24, y2: 24 }),
                h('line', { className: 'sa-grid-line', x1: 8, x2: 472, y1: 62, y2: 62 }),
                h('path', { className: 'sa-trend-area', d: 'M12 88 C60 84 82 70 118 72 C158 74 170 52 210 54 C252 56 270 34 310 38 C348 42 372 20 414 22 C440 23 452 16 468 10 L468 98 L12 98 Z' }),
                h('path', { className: 'sa-trend-line', d: 'M12 88 C60 84 82 70 118 72 C158 74 170 52 210 54 C252 56 270 34 310 38 C348 42 372 20 414 22 C440 23 452 16 468 10' }),
                h('circle', { className: 'sa-trend-dot', cx: 468, cy: 10, r: 3.2 }),
              ),
            ),
            h('div', { className: 'sa-flow-mini' },
              [['Citations', 78], ['Publications', 62], ['h-index', 48]].map(([label, width]) => h('div', { className: 'sa-flow-mini-card', key: label },
                h('div', { className: 'sa-flow-mini-label' }, label),
                h('div', { className: 'sa-flow-mini-bar' }, h('i', { style: { width: `${width}%` } })),
              )),
            ),
          ),
          h('div', { className: 'sa-flow-stamp' }, h(Icon, { name: 'file', size: 12 }), '中文 CV / English CV · DOCX'),
        ),
      )
    }
