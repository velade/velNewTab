/* 初始化 */
var bgc = null; //聲明背景實際內容的變量
var storage = null; //聲明實際存儲的方式的變量
var toptip = document.querySelector(".toptip"); //聲明工具提示的變量
var settings = {};

/* 語言設定 */
document.querySelector("title").textContent = chrome.i18n.getMessage("title");
document.querySelector(".settings .title > span").textContent = chrome.i18n.getMessage("settings");
document.querySelector(".ivURL").textContent = chrome.i18n.getMessage("ivURL");
document.querySelector(".bgmoveStrength").textContent = chrome.i18n.getMessage("bgmoveStrength");
document.querySelector(".videovol").textContent = chrome.i18n.getMessage("videovol");
document.querySelector(".response").textContent = chrome.i18n.getMessage("response");
document.querySelector("#bgmove").textContent = chrome.i18n.getMessage("bgmove");
document.querySelector("#videomute").textContent = chrome.i18n.getMessage("videomute");
document.querySelector("#sync").textContent = chrome.i18n.getMessage("sync");
document.querySelector("#touch").textContent = chrome.i18n.getMessage("touch");
document.querySelector(".save").textContent = chrome.i18n.getMessage("save");
document.querySelector(".refresh").textContent = chrome.i18n.getMessage("refresh");

document.querySelector(".uploadButton").setAttribute("data-tip", chrome.i18n.getMessage("uploadButton"));
document.querySelector(".bgmove_tip").setAttribute("data-tip", chrome.i18n.getMessage("bgmove_tip"));
document.querySelector(".sync_tip").setAttribute("data-tip", chrome.i18n.getMessage("sync_tip"));
document.querySelector("#bgurl").setAttribute("placeholder", chrome.i18n.getMessage("ivPlaceholder"));
document.querySelector(".gbars").setAttribute("data-title", chrome.i18n.getMessage("gbars"));
document.querySelector(".gswitchs").setAttribute("data-title", chrome.i18n.getMessage("gswitchs"));
document.querySelector(".wallpapers").setAttribute("data-title", chrome.i18n.getMessage("wallpapers"));

chrome.storage.local.get(["sync", "version"], syncs => {
    if (syncs.sync == "yes") { //當設定為同步時
        storage = chrome.storage.sync; //使用sync方式同步存儲
    } else {
        storage = chrome.storage.local; //使用local方式本地存儲
    }


    storage.get(["bgurl", "bgtype", "bgmove", "videomute", "videovol", "response", "touch", "bgmoveStrength", "history", "uploadedRes", "version"], settingsres => {
        /* 驗證配置版本 */
        if (settingsres.version == undefined || settingsres.version != chrome.runtime.getManifest().version) {
            storage.set({
                "version": chrome.runtime.getManifest().version,
                "bgurl": settingsres.bgurl || "〔Default〕",
                "bgtype": settingsres.bgtype || "built-in",
                "touch": settingsres.touch || "no",
                "bgmove": settingsres.bgmove || "yes",
                "videomute": settingsres.videomute || "no",
                "videovol": settingsres.videovol || 20,
                "response": settingsres.response || 75,
                "bgmoveStrength": settingsres.bgmoveStrength || 20,
                "uploadedRes": settingsres.uploadedRes || null,
                "history": settingsres.history || []
            }).then(() => {
                chrome.storage.local.set({ "sync": settingsres.sync || "no" }).then(() => {
                    location.reload(); //刷新以應用變更
                }); //同步設定始終保存在本地
            });
        }

        settings = settingsres;
        /* 背景設定 */
        if (settings.bgtype == "file") {
            let bgurl = settings.uploadedRes || "Wallpapers/Default"; //上傳的數據為空時使用默認背景
            loadBG(bgurl);
        } else if (settings.bgtype == "built-in") {
            let bgurl = "Wallpapers/" + settings.bgurl.replaceAll(/[〔〕]/g, "");
            loadBG(bgurl);
        } else {
            let bgurl = settings.bgurl || "Wallpapers/Default"; //未設定背景時使用默認背景
            loadBG(bgurl);
        }
        /* 初始讀取 */
        if (settings.uploadedRes) {
            drawAlbum("history", chrome.i18n.getMessage("uploaded_file"), settings.uploadedRes, "file");
        }
        for (const his of settings.history) {
            let showName = his;
            let realSrc = his;
            drawAlbum("history", showName, realSrc, "url");
        }
        chrome.runtime.getPackageDirectoryEntry(res => {
            res.getDirectory("Wallpapers", {}, r => {
                let dir = r.createReader();
                dir.readEntries(result => {
                    for (const wallpaper of result) {
                        let wpname = wallpaper.name;
                        let showName = `〔${wpname}〕`;
                        let realSrc = `Wallpapers/${wpname}`;
                        drawAlbum("built-in", showName, realSrc, "built-in");
                    }
                })
            })
        })
        /* 事件處理 */
        document.addEventListener("dblclick", (e) => { //雙擊彈出設定框
            if (e.target.className != "bg") return;
            let settingsbox = document.querySelector(".settings");
            document.querySelector("#touch").checked = !!(settings.touch == "yes");
            document.querySelector("#sync").checked = !!(settings.sync == "yes");
            document.querySelector("#bgmove").checked = !!(settings.bgmove == "yes");
            document.querySelector("#videomute").checked = !!(settings.videomute == "yes");
            document.querySelector("#videovol").value = (settings.videovol !== undefined) ? settings.videovol : 50;
            document.querySelector("#response").value = (settings.response !== undefined) ? settings.response : 75;
            document.querySelector("#bgmoveStrength").value = (settings.bgmoveStrength !== undefined) ? settings.bgmoveStrength : 20;
            document.querySelector("#bgurl").value = settings.bgurl || "";
            let bgtype = settings.bgtype || "url";
            document.querySelector("#bgurl").setAttribute("data-type", bgtype);
            if (bgtype == "file") {
                document.querySelector("#bgurl").value = chrome.i18n.getMessage("uploaded_file");
            } else if (bgtype == "built-in") {
                document.querySelector("#bgurl").value = `${settings.bgurl}`
            }
            if (settingsbox.getAttribute("data-show") == "no") {
                settingsbox.setAttribute("data-show", "yes");
            }
            let responseArea = document.querySelector(".responseArea");
            responseArea.style.width = ((document.body.offsetWidth - 310) * ((100 - document.querySelector("#response").value) / 100)) + "px";
        })

        document.querySelector(".save").addEventListener("click", () => { //設定保存
            let bgmove = document.querySelector("#bgmove").checked ? "yes" : "no";
            let videomute = document.querySelector("#videomute").checked ? "yes" : "no";
            let videovol = document.querySelector("#videovol").value;
            let response = document.querySelector("#response").value;
            let bgmoveStrength = document.querySelector("#bgmoveStrength").value;
            let bgtype = document.querySelector("#bgurl").getAttribute("data-type");
            let sync = (document.querySelector("#sync").checked && bgtype != "file") ? "yes" : "no";
            let touch = document.querySelector("#touch").checked ? "yes" : "no";
            if (sync == "yes") {
                storage = chrome.storage.sync;
            } else {
                storage = chrome.storage.local;
            }
            if (document.querySelector(".upload").files.length > 0 && bgtype == "file") {
                document.querySelector("#bgurl").value = chrome.i18n.getMessage("uploading_file");
                let filedata = new FileReader();
                filedata.onload = (e) => {
                    chrome.storage.local.set({ "uploadedRes": e.target.result }).then(() => {
                        chrome.storage.local.get(["uploadedRes"]).then(res => {
                            if (res.uploadedRes) {
                                document.querySelector("#bgurl").value = chrome.i18n.getMessage("uploaded_file");
                                chrome.storage.local.set({ "bgurl": document.querySelector("#bgurl").value, "bgtype": bgtype, "touch": touch, "bgmove": bgmove, "videomute": videomute, "videovol": videovol, "response": response, "bgmoveStrength": bgmoveStrength }).then(() => {
                                    chrome.storage.local.set({ "sync": "no" }).then(() => {
                                        location.reload(); //刷新以應用變更
                                    }); //同步設定始終保存在本地
                                });
                            } else {
                                document.querySelector("#bgurl").value = chrome.i18n.getMessage("upload_fail");
                            }
                        });
                    });
                }
                filedata.readAsDataURL(document.querySelector(".upload").files[0]);
            } else {
                if (!settings.history) settings.history = [];
                if (bgtype == "url") {
                    let url = document.querySelector("#bgurl").value;
                    settings.history = settings.history.filter(function (value) {
                        return value && value != url;
                    })
                    settings.history.unshift(url);
                }
                storage.set({
                    "bgurl": document.querySelector("#bgurl").value,
                    "bgtype": bgtype,
                    "touch": touch,
                    "bgmove": bgmove,
                    "videomute": videomute,
                    "videovol": videovol,
                    "response": response,
                    "bgmoveStrength": bgmoveStrength,
                    "history": settings.history
                }).then(() => {
                    chrome.storage.local.set({ "sync": sync }).then(() => {
                        location.reload(); //刷新以應用變更
                    }); //同步設定始終保存在本地
                });
            }
        })

        document.querySelector(".responseSetting").addEventListener("mouseenter", () => {
            let responseArea = document.querySelector(".responseArea");
            responseArea.style.opacity = 1;
        })

        document.querySelector(".responseSetting").addEventListener("mouseleave", () => {
            let responseArea = document.querySelector(".responseArea");
            responseArea.style.opacity = 0;
        })

        document.querySelector("#response").addEventListener("change", () => {
            let x = 100 - document.querySelector("#response").value;
            let responseArea = document.querySelector(".responseArea");
            responseArea.style.width = ((document.body.offsetWidth - 310) * (x / 100)) + "px";
        })

        document.querySelector(".refresh").addEventListener("click", () => {
            chrome.storage.local.get(["sync", "uploadedRes"], res => {
                settings.sync = res.sync;
                settings.uploadedRes = res.uploadedRes;
                chrome.storage.local.clear();
                chrome.storage.local.set(settings, () => {
                    location.reload();
                });
            })
        })

        document.querySelector(".close").addEventListener("click", () => { //設定框關閉
            let settingsbox = document.querySelector(".settings");
            if (settingsbox.getAttribute("data-show") == "yes") {
                settingsbox.setAttribute("data-show", "no");
            }
        })

        document.addEventListener("contextmenu", (e) => { //屏蔽右鍵選單
            e.preventDefault();
        })

        document.querySelectorAll("[data-tip]").forEach((item) => { //自定義工具提示
            item.addEventListener("mouseenter", (e) => {
                showToptip(item, e);
            })
            item.addEventListener("mouseleave", () => {
                hideToptip();
            })
        })

        if (settings.touch == "yes") {
            document.querySelector(".launcher").setAttribute("class", "launcher touch");
            document.querySelector(".showbutton").addEventListener("touchend", function () {
                if (this.getAttribute("data-openstate") == "open") {
                    this.setAttribute("data-openstate", "close");
                    document.querySelector(".launcher").style.right = "-295px";
                } else {
                    this.setAttribute("data-openstate", "open");
                    document.querySelector(".launcher").style.right = "0px";
                }
            })
        } else {
            document.body.addEventListener("mousemove", (e) => { //滑鼠移動響應
                /* 啟動器響應 */
                let fullW = document.body.offsetWidth - 310; //啟動器響應寬度
                let offset = (e.pageX - (fullW * (settings.response / 100))) / (fullW - (fullW * (settings.response / 100))); //滑鼠位址百分比
                offset = 1 - offset; //取反
                let launcher = document.querySelector(".launcher"); //獲取啟動器DOM
                let la_right = -300 * offset; //計算right屬性值
                /* 限定啟動器移動範圍 */
                if (la_right < -295) {
                    la_right = -295;
                } else if (la_right > 0) {
                    la_right = 0;
                }
                launcher.style.right = la_right + "px"; //設定新right值
                /* 背景響應 */
                if (bgc && settings.bgmove == "yes") { //僅當背景響應開啟時生效
                    let offsetX = e.pageX / document.body.offsetWidth;
                    let offsetY = e.pageY / document.body.offsetHeight;
                    let strength = parseInt(settings.bgmoveStrength);
                    bgc.style.left = -strength * offsetX + "px";
                    bgc.style.top = -strength * offsetY + "px";
                }
                /* 工具提示跟隨 */
                toptip.style.top = e.pageY + 16 + "px";
                toptip.style.left = e.pageX + 16 + "px";
            })
        }

        document.querySelector(".uploadButton").addEventListener("click", () => { //文件上傳按鈕觸發
            document.querySelector(".upload").click();
        })

        document.querySelector(".upload").addEventListener("change", () => { //選擇文件後變更url類型
            document.querySelector("#bgurl").setAttribute("data-type", "file");
            document.querySelector("#bgurl").value = chrome.i18n.getMessage("selected_file");
        })

        document.querySelector("#bgurl").addEventListener("input", () => { //手動輸入變更url類型
            document.querySelector("#bgurl").setAttribute("data-type", "url");
        })
    })
})

/* 背景加載函數 */
function loadBG(url) {
    let bg = document.querySelector(".bg"); //獲取背景框
    let img = new Image(); //聲明新圖片
    chrome.bookmarks.getTree().then((res) => { //背景加載後，啟動器書籤加載
        let bms = res[0]["children"][0];
        let bm1 = document.querySelectorAll(".launcher .bm")[0];
        loadBM(bm1, bms);

        img.src = url; //嘗試以圖片方式載入URL
    })
    img.onerror = (e) => { //當讀取錯誤時（非圖片時）處理
        /* 嘗試以影片方式載入URL */
        let video = document.createElement("video");
        video.src = url;
        video.autoplay = true;
        video.loop = true;
        video.muted = settings.videomute == "yes";
        video.volume = settings.videovol / 100;
        if (settings.bgmove == "yes") {
            video.style.width = `calc(100% + ${settings.bgmoveStrength}px)`;
            video.style.height = `calc(100% + ${settings.bgmoveStrength}px)`;
        }
        video.addEventListener("canplay", () => {
            bg.textContent = "";
            bg.appendChild(video);
            bgc = document.querySelector(".bg > video");
        })
    }
    img.onload = () => { //讀取成功處理
        if (settings.bgmove == "yes") {
            img.style.width = `calc(100% + ${settings.bgmoveStrength}px)`;
            img.style.height = `calc(100% + ${settings.bgmoveStrength}px)`;
        }
        bg.textContent = "";
        bg.appendChild(img);
        bgc = document.querySelector(".bg > img");
    }
}

/* 書籤讀取函數 */
function loadBM(bmarea, bmtree) {
    if (bmarea.querySelector(".bmlist").querySelectorAll("*").length > 0) return;
    bmarea.querySelector(".title > span").textContent = bmtree.title; //為書籤實際區域設定標題
    let bms = bmtree["children"]; //獲取當前書籤樹的書籤
    for (const bm of bms) { //遍歷讀出每個書籤
        if (bm.children === undefined) { //如果當前書籤不是文件夾
            let item = document.createElement("a"); //創建書籤條目
            item.className = "bm_link";
            item.href = bm.url;
            let domain = bm.url.match(/(^.+?\/\/.+?)(?=\/|$)/)[1]; //獲取網站域名
            item.innerHTML = `<img src="no-icon.svg"><span title="${bm.title}">${bm.title}</span>`;
            bmarea.querySelector(".bmlist").appendChild(item); //追加條目到書籤列表實際區域

            // 獲取站點圖標
            chrome.storage.local.get([bm.url], cachedIcon => {
                cachedIcon = cachedIcon[bm.url];
                let iconEle = item.querySelector("img"); //獲取圖標元素
                if (cachedIcon) {
                    iconEle.src = cachedIcon; //設定為緩存的圖標
                } else {
                    var img = new Image(); //聲明圖標圖片
                    img.onerror = () => { //當無法從默認位址讀取時
                        var img = new Image();
                        img.onload = function () { //當可以從谷歌服務獲取圖標時
                            itu(`https://www.google.com/s2/favicons?domain=${domain}&sz=24`, function (data) {
                                let trueurl = (data == "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAqpJREFUOE9jZKAQMML0h4au4nz567WItYmS6e9ff7Lff/hu8vHTDx6QPB8vxxdBAc4zbOwsU4+euXdanE30zerVYd9BcmADQJq//H4vpaImnvrl608/FUVhMTklIeFfv/8ysLEyMyjKCTPs3n3j7YNH71/x8bJtunPr9WweVsFnIEPABtj5T5XVV5fO/vb9T5SWjpisorwwAzcXG4ORrgzD12+/GOSl+Biev/7GcPnGM4Zly88+5uNmW3bx9vOphzZmPwYbUNm8PejZ848tqUmWmq/efAH7ipWVGUzrakiCDfj7j4Hh0Kn7YCfPX3TyurSUQE17rec6sAHFNZv38nCz6deWuQlv2n0NJVidbdQY+LhZGD59/cOw98gtBiU5IYY16y6+/fr918X+Vj9nsAFJOas+JiWY8+lqSIEVwQBMM4gPcsHNe28Ybt59xSAmwsMwZ96JTwumhfODDQiOW/i3o8mPSUVegGHX4TsMMpICYAyyGRnsP3Gf4cPH7wwgi8prNv5btySBGW7A5J4QJklRLrBTT5x7AA5AEQEODANAgaqhLM5QVrPx33qYAYnZKz8mJ1rwWRvLwTUcPfsIzlaSE2EAGQ4Cbz78AHtj9tzjnxZOj4B4ARaIDRVuwjBdsECD8aUlBRjM9KTA3IqG7W9//fpzsb8dGogVjdsDn7/42JqabKkJcwW6ASCNfq5aDCfOP2KYOefYdWlJgeqOes/1SAlJMvvTl19RqUmWsjBD7jz8AE48kPQgxfDyzSeGmbOPPRbgZUdNSIikLJr68fNPPxlJfjEvL23h37//Mtx79Jbh16+/DI/vv3/7+NmHVwI87Jvu3EFLyrD8AMpMVkZKJj9//c55//67yafPP3j+//8PzkzCQlynuThYppw6c/8sP3pmQokrEjkAXks6IN8w3ycAAAAASUVORK5CYII=") ? "no-icon.svg" : data;
                                iconEle.src = trueurl; //設定為谷歌獲取的圖標
                                chrome.storage.local.set({ [bm.url]: trueurl });
                            }, "image/png")
                            //console.clear(); //清除圖片404錯誤（因已設定圖標，此處不算做錯誤）
                        }
                        img.src = `https://www.google.com/s2/favicons?domain=${domain}&sz=24`; //嘗試從Google服務獲取favicon
                    }
                    img.onload = function () { //當可以從默認路徑讀取時
                        iconEle.src = `${domain}/favicon.ico`; //設定為網站默認圖標
                        itu(`${domain}/favicon.ico`, function (data) {
                            chrome.storage.local.set({ [bm.url]: data });
                        }, "image/png")
                    }
                    img.src = domain + "/favicon.ico"; //嘗試讀取默認favicon
                }
            })

        } else { //如果當前書籤是檔案夾
            let item = document.createElement("div"); //創建書籤條目
            item.className = "bm_dir";
            item.innerHTML = `<img src="dir.svg"><span title="${bm.title}">${bm.title}</span>`; //為條目設定內容（檔案夾固定圖標，因此無須獲取favicon）
            bmarea.querySelector(".bmlist").appendChild(item); //追加條目到書籤實際區域

            item.addEventListener("click", () => { //為點擊時加載檔案夾添加事件監聽
                let nbmarea = document.createElement("div"); //創建新的書籤實際區域
                nbmarea.className = "bm";
                nbmarea.style.left = "300px";
                let nbmareaTitle = document.createElement("div"); //創建新區域的標題
                nbmareaTitle.className = "title";
                nbmareaTitle.innerHTML = `<img src="back.svg" class="back"><span>${bm.title}</span>`; //子目錄擁有返回按鈕
                let nbmareaList = document.createElement("div");
                nbmareaList.className = "bmlist"; //創建新的書籤列表實際區域
                nbmarea.appendChild(nbmareaTitle); //追加標題到書籤實際區域
                nbmarea.appendChild(nbmareaList); //追加列表到書籤實際區域
                document.querySelector(".launcher").appendChild(nbmarea); //追加書籤實際區域到啟動器

                loadBM(nbmarea, bm); //遞歸加載當前檔案夾的書籤
                setTimeout(() => { //執行切換，計時器防止與上面初始化新級別衝突導致動畫丟失
                    nbmarea.previousElementSibling.style.left = "-300px"; //將上一級書籤實際區域移動出視野
                    if (settings.touch == "yes") {
                        nbmarea.style.left = "40px"; //將本級書籤實際區域移入視野
                    } else {
                        nbmarea.style.left = "0px"; //將本級書籤實際區域移入視野
                    }
                }, 0)

                nbmareaTitle.querySelector("img.back").addEventListener("click", () => { //為新區域的返回按鈕添加事件監聽
                    nbmarea.previousElementSibling.style.pointerEvents = "none"; //為防止按太快導致的BUG，暫停上一級書籤的事件響應
                    if (settings.touch == "yes") {
                        nbmarea.previousElementSibling.style.left = "40px"; //將上一級書籤實際區域移入視野
                    } else {
                        nbmarea.previousElementSibling.style.left = "0px"; //將上一級書籤實際區域移入視野
                    }
                    nbmarea.style.left = "300px";//將本級書籤實際區域移出視野
                    setTimeout(() => { //等待動畫完成
                        nbmarea.previousElementSibling.style.pointerEvents = "auto"; //恢復一級的事件響應
                        nbmarea.parentNode.removeChild(nbmarea); //將本級書籤移除以節約資源佔用
                    }, 500);
                })

            })
        }
    }
}

/* 顯示工具提示 */
function showToptip(source, event) {
    let toptip = document.querySelector(".toptip");
    toptip.innerHTML = source.getAttribute("data-tip");
    toptip.style.opacity = "1";
}
/* 隱藏工具提示 */
function hideToptip() {
    let toptip = document.querySelector(".toptip");
    toptip.style.opacity = "0";
}

/* Image to dataUrl 圖片到DataUrl函數*/
function itu(url, callback, outputFormat) {
    var img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = function () {
        var canvas = document.createElement('CANVAS');
        var ctx = canvas.getContext('2d');
        var dataURL;
        canvas.height = this.height;
        canvas.width = this.width;
        ctx.drawImage(this, 0, 0);
        dataURL = canvas.toDataURL(outputFormat);
        callback(dataURL);
        canvas = null;
    };
    img.src = url;
}

/* 繪製相冊項目 */
function drawAlbum(target, showName, realSrc, dataType) {
    let t = document.querySelector(`.wallpapers_area.${target}`);
    t.style.display = "grid";
    let wallpaper = document.createElement("div");
    wallpaper.className = "wallpaper"
    t.appendChild(wallpaper);
    let pic = new Image();
    pic.src = realSrc;
    pic.className = "wallpaper-in";
    pic.onerror = function () { //非圖片
        let video = document.createElement("video");
        video.src = realSrc;
        video.className = "wallpaper-in";
        video.autoplay = false;
        video.loop = true;
        video.muted = true;
        wallpaper.addEventListener("click", () => {
            document.querySelectorAll(".wallpaper").forEach((item) => {
                item.setAttribute("data-select", "no");
            })
            wallpaper.setAttribute("data-select", "yes");
            document.querySelector("#bgurl").value = showName;
            document.querySelector("#bgurl").setAttribute("data-type", dataType);
            loadBG(realSrc);
        })
        wallpaper.addEventListener("mouseenter", e => {
            video.play();
        })
        wallpaper.addEventListener("mouseleave", e => {
            video.pause();
        })
        wallpaper.appendChild(video);
        if (target == "history") {
            let del = document.createElement("div");
            del.className = "history_del";
            del.addEventListener("click", e => {
                e.stopPropagation();
                if (dataType == "file") {
                    chrome.storage.local.set({ "uploadedRes": null }).then(() => {
                        document.querySelector(`.wallpaper-in[src="${realSrc}"]`).parentElement.remove();
                        if (settings.history.length < 1) {
                            t.style.display = "none";
                        }
                    });
                } else {
                    settings.history = settings.history.filter(function (value) {
                        return value && value != realSrc;
                    })
                    chrome.storage.local.set({ "history": settings.history }).then(() => {
                        document.querySelector(`.wallpaper-in[src="${realSrc}"]`).parentElement.remove();
                        if (settings.history.length < 1) {
                            t.style.display = "none";
                        }
                    });
                }
            })
            wallpaper.appendChild(del);
        }
    }
    pic.onload = function () {
        if (settings.bgurl == showName) {
            wallpaper.setAttribute("data-select", "yes");
        }
        wallpaper.addEventListener("click", () => {
            document.querySelectorAll(".wallpaper").forEach((item) => {
                item.setAttribute("data-select", "no");
            })
            wallpaper.setAttribute("data-select", "yes");
            document.querySelector("#bgurl").value = showName;
            document.querySelector("#bgurl").setAttribute("data-type", dataType);
            loadBG(realSrc);
        })
        wallpaper.appendChild(pic);
        if (target == "history") {
            let del = document.createElement("div");
            del.className = "history_del";
            del.addEventListener("click", e => {
                e.stopPropagation();
                if (dataType == "file") {
                    chrome.storage.local.set({ "uploadedRes": null }).then(() => {
                        document.querySelector(`.wallpaper-in[src="${realSrc}"]`).parentElement.remove();
                        if (settings.history.length < 1) {
                            t.style.display = "none";
                        }
                    });
                } else {
                    settings.history = settings.history.filter(function (value) {
                        return value && value != realSrc;
                    })
                    chrome.storage.local.set({ "history": settings.history }).then(() => {
                        document.querySelector(`.wallpaper-in[src="${realSrc}"]`).parentElement.remove();
                        if (settings.history.length < 1) {
                            t.style.display = "none";
                        }
                    });
                }
            })
            wallpaper.appendChild(del);
        }
    }
}