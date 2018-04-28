﻿//Definition
DataBox = twaver.DataBox;
ElementBox = twaver.ElementBox;
Data = twaver.Data;
Link = twaver.Link;
Node = twaver.Node;
Property = twaver.Property;
Column = twaver.Column;
Tab = twaver.Tab;
Network = twaver.vector.Network;
Accordion = twaver.controls.Accordion;
BorderPane = twaver.controls.BorderPane;
List = twaver.controls.List;
PropertySheet = twaver.controls.PropertySheet;
SplitPane = twaver.controls.SplitPane;
TitlePane = twaver.controls.TitlePane;
Tree = twaver.controls.Tree;
var registeredImages = new Array();
demo = {};
var multiSelectImgContex = document.createElement('div');

//根据模型ID获取实例列表
function getInstanceListByModule(obj,moduleID) {   
    $('.instanceImgUl').remove();
    var pageSize = 10;
    var instanceList = searchInstanceList(moduleID,1,pageSize);
    var instanceHtml = "<ul style=\"display:none; \" class=\"instanceImgUl\">\n";
    for(var i=0;i<instanceList.length;i++){
        instanceHtml += "<li style=\"list-style: none;\"><a href=\"javascript:;\" style=\"white-space: nowrap; font-size: 14px;\" ><span class=\"instanceImgDiv\" id=\""+moduleID+"_"+instanceList[i].ID+"\" style=\"width:30px;  heigth:30px; display:inline\"></span><span class=\"instanceNameSpan\" style=\"white-space: nowrap;\" wholeName=\""+instanceList[i].名称+"\">"+instanceList[i].名称+"</span></a></li>\n"
    }
    var instanceNum = searchInstanceList(moduleID,2,pageSize).length;
    if(instanceNum==0)instanceHtml += "</ul>";
    else instanceHtml += "<li style=\"list-style: none;\"><button class=\"showMoreList\" onclick=\"showMoreList("+moduleID+","+pageSize+")\">加载更多</button></li></ul>";
    $(obj).after(instanceHtml);
    for(var j=0;j<instanceList.length;j++){
        demo.Util.addDraggableButton(document.getElementById(moduleID+"_"+instanceList[j].ID),instanceList[j].名称,instanceList[j].imagePath, 'demo.Img');	
    }
    $(".instanceImgUl").find("a").css("font-size", "14px");
    navToggle(obj);
    autoCalLength();
    $('#leftPane').parent().on('mouseup',function(){
        autoCalLength();
    })
    showMoreListStyle();
}

//显示更多实例
function showMoreList(moduleID,pageSize) {
    var currentCount = $('.instanceImgUl').children().length-1;
    var addInstanceList = searchInstanceList(moduleID,currentCount/pageSize+1,pageSize);
    var addInstanceHtml = "";
    for(var i=0;i<addInstanceList.length;i++){
        addInstanceHtml += "<li style=\"list-style: none;\"><a href=\"javascript:;\" style=\"white-space: nowrap;\" ><span class=\"instanceImgDiv\" id=\""+moduleID+"_"+addInstanceList[i].ID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span class=\"instanceNameSpan\" style=\"white-space: nowrap;\" wholeName=\""+addInstanceList[i].名称+"\">"+addInstanceList[i].名称+"</span></a></li>\n"
    }
    var addInstanceNum = searchInstanceList(moduleID,currentCount/pageSize+2,pageSize).length;
    if(addInstanceNum!=0)addInstanceHtml += "<li style=\"list-style: none;\"><button class=\"showMoreList\" onclick=\"showMoreList("+moduleID+","+pageSize+")\">加载更多</button></li>"
    $('.showMoreList').parent().remove();
    $('.instanceImgUl').append(addInstanceHtml);
    for(var j=0;j<addInstanceList.length;j++){
        demo.Util.addDraggableButton(document.getElementById(moduleID+"_"+addInstanceList[j].ID),addInstanceList[j].名称,addInstanceList[j].imagePath, 'demo.Img');	
    }
    showMoreListStyle();
}

//"显示更多"按钮鼠标效果
function showMoreListStyle() {
    $('.showMoreList').on('mouseover',function(){
        $(this).css('background','#007DD5');
        $(this).css('color','white');
    })
    $('.showMoreList').on('mouseleave',function(){
        $(this).css('background','none');
        $(this).css('color','#ABB1B7');
    })
}

//改变工具栏下拉菜单背景颜色
function changeBackgroundColor(obj) {
    $('.toggleButtonLi').css('background','white');
    $(obj).css('background','#CFCFCF');
}

//点击工具栏触发动作
function doTopoAction(name,obj) {
    var tempHtml = $(obj).find('span').eq(0).html();
    if($(obj).find('span').length <= 1){
        tempHtml = $(obj).html();
        $("#"+name+"Div").parent().css('width',$(obj).find('span').width()+40+'px');
        $("#"+name+"Div").css('width',$(obj).find('span').width()+15+'px');
    }
    $("#"+name+"Div").html(tempHtml);
    $('.toggleButtonDiv').remove();
    $('#windowMask').remove();
}

//树显示自动变换长度
function autoCalLength(){
    $('.instanceNameSpan').each(function(){
        var textContex = $(this).attr("wholeName");
        var reduceNum = 1;
        var checkWidth = true;
        var indexNum = 0;
        for(var i=0;checkWidth;i++){
            checkWidth = parseInt($('#leftPane').css('width'))-190<parseInt($(this).css('width'));
            var tempContex = $(this).html();
            var tempContexLength = tempContex.length+reduceNum;
            checkWidth?$(this).html(textContex.substring(0,tempContex.length-reduceNum-3)+'...'):tempContexLength<textContex.length?$(this).html(textContex.substring(0,tempContexLength)+(tempContexLength<textContex.length?'...':'')):$(this).html(textContex);
        }
    })
}

//模型展开前要清除之前展开模型实例内容
function moduleToggle(obj){
    $('.instanceImgUl').remove();
    navToggle(obj);
}

//树展开
function navToggle(obj) {
    var parent = $(obj).parent().parent();//获取当前页签的父级的父级
    var labeul =$(obj).parent("li").find(">ul")	 
    if ($(obj).parent().hasClass('open') == false) {
        //展开未展开
        parent.find('ul').slideUp(300);
        parent.find("li").removeClass("open")
        parent.find('li a').removeClass("active").find(".arrow").removeClass("open")
        $(obj).parent("li").addClass("open").find(labeul).slideDown(300);
        $(obj).addClass("active").find(".arrow").addClass("open")
    }else{
        $(obj).parent("li").removeClass("open").find(labeul).slideUp(300);
        if($(obj).parent().find("ul").length>0){
            $(obj).removeClass("active").find(".arrow").removeClass("open")
        }else{
            $(obj).addClass("active") 
        }
    }
}

//图标组展开
function imgListtoggle(i) {
    var k = 0;
     $(".imgListInGroup").each(function(index,element){
         if(index == i && "none" == element.style.display){
             element.style.display = "block";
             k = i;
         }else{
             element.style.display = "none";
         }
     })
     $(".imageGroupArrow").each(function(index,element){
         if(index == k && element.parentElement.nextElementSibling.style.display == "block"){
             element.style.borderLeft = "5px solid transparent";
             element.style.borderRight = "5px solid transparent";
             element.style.borderTop = "10px solid rgba(0,0,0,0.5)";
         }else{
             element.style.borderLeft = "10px solid rgba(0,0,0,0.5)";
             element.style.borderBottom = "5px solid transparent";
             element.style.borderTop = "5px solid transparent";
         }
     })
}

//分页查询
function searchInstanceList(moduleID,pageNum,pageSize){
    var instanceList = null;
    if(undefined==pageNum){
        pageNum = 1;
    }
    $.ajax({
        type: 'post',
        xhrFields:{withCredentials:true},
        url: config.webServer+'instance/queryInstance.do',
        data: {"pageSize":pageSize,"pageNum":pageNum,"moduleID":moduleID},
        async:false,
        success: function (data) {
            if (data.code == "000000") {
                instanceList = data.data.resultSet;
            } else {
                alertMsg(data.message);
            }
        },
        dataType: 'json'
    });
    return instanceList;
}

//获取当前实例最多可选层级
function getRelationshipNum(curInstanceID,topologyJson){
    var relationshipNums = {relationshipNum: []};
    var moduleID = parseInt(curInstanceID.split("_")[0]);
    var instanceID = parseInt(curInstanceID.split("_")[1]);
    if(instanceID-instanceID != 0) {
         alertMsg("当前节点未关联模型实例，不存在任何关系！");
         return;
     } else {
        //  $.ajax({
        //      type: 'post',
        //      xhrFields:{withCredentials:true},
        //      url: config.webServer+'consumeGraph/getRelationshipLevel.do',
        //      data: {"instanceID":instanceID,"moduleID":moduleID,"topologyJson":topologyJson},
        //      async:false,
        //      success: function (data) {
        //              if (data.code == "000000") {
        //                  relationshipNums = data.data;
        //              } else {
        //                  alertMsg(data.message);
        //              }
        //          },
        //          dataType: 'json'
        //      });
        var level = 5;
        for(var i = -5; i <= level; i++) {
            if(i == 0) {
                continue;
            }
            relationshipNums.relationshipNum.push(i)
        }
        console.log(relationshipNums.relationshipNum)
         return relationshipNums;
     }
}
//获取当前实例对应层级的所有关系数据
function getRelationshipList(curInstanceID,num,derection){
    var relationshipList = null;
    $.ajax({
        type: 'POST',
        xhrFields:{withCredentials:true},
        url: 'http://192.168.1.158:9999/mockjsdata/3/CMDB/getRelationshipList',
        data: {"curInstanceID":curInstanceID,"num":num,"derection":derection},
        async:false,
        success: function (data) {
            if (data["code"] == "000000") {
                relationshipList = data["data"];
            } else {

            }
        },
        dataType: 'json'
    });
    return relationshipList;
}

demo.Util = {
    registerImage: function (url, svg) {
        var image = new Image();
        image.src = url;
        var views = arguments;
        var imageName = demo.Util.getImageName(url);
        registeredImages.push(imageName);
        image.onload = function () {
            twaver.Util.registerImage(imageName, image, 50, 50, svg === true);
            image.onload = null;
            for (var i = 1; i < views.length; i++) {
                var view = views[i];
                if (view.invalidateElementUIs) {
                    view.invalidateElementUIs();
                }
                if (view.invalidateDisplay) {
                    view.invalidateDisplay();
                }
            }
        };
    },
    
    getImageName: function (url) {
        var index = url.lastIndexOf('/');
        var name = url;
        if (index >= 0) {
            name = url.substring(index + 1);
        }
        index = name.lastIndexOf('.');
        if (index >= 0) {
            name = name.substring(0, index);
        }
        return name;
    },
    appendChild: function (e, parent, top, right, bottom, left) {
        e.style.position = 'absolute';
        if (left != null) e.style.left = left + 'px';
        if (top != null) e.style.top = top + 'px';
        if (right != null) e.style.right = right + 'px';
        if (bottom != null) e.style.bottom = bottom + 'px';
        parent.appendChild(e);
    },
    addButton: function (div, name, src, callback) {
        var buttonDiv = document.createElement('div');
        $(buttonDiv).css('width', '30px');
        $(buttonDiv).css('height', '30px');
        $(buttonDiv).css('float', 'left');
        $(buttonDiv).css('margin', '0 10px 0 0 ');
        $(buttonDiv).css('padding', '0');
        
        var button = document.createElement('input');
        button.setAttribute('width', '30px');
        button.setAttribute('height', '30px');
        button.setAttribute('type', src ? 'image' : 'button');
        button.setAttribute('title', name);
        button.style.verticalAlign = 'top';
        if (src) {
            button.style.padding = '4px 4px 4px 4px';
            if (src.indexOf('/') < 0) {
                src = '../../../../../src/assets/img/toolbar/' + src + '.png';
                
            }
            $("#autoLayoutDiv").parent().css("border-right", "1px solid #000")
            button.setAttribute('src', src);
        } else {
            button.value = name;
        }
        button.addEventListener('click', callback, false);
        buttonDiv.appendChild(button);
        div.appendChild(buttonDiv);
        return buttonDiv;
    },
    addToogleButton: function (div, name, src, self) {
        var actionList = demo.Util.chooseToogleButton(name);
        var actionType = actionList[0];
        var actionZHType = null != actionList[1] ? actionList[1] : actionList[0];
        //下拉菜单是否有图标，没有图标的在点击文字的时候需要将菜单栏按钮值相应改变
        var hasImage = actionList[2];
        //下拉菜单内容是否为文本，非文本需要做处理
        var contextType = actionList[3];
        var buttonDiv = document.createElement('div');
        if (src) {
            if (src.indexOf('/') < 0) {
                src = '../../../../../src/assets/img/toolbar/' + src + '.png';
            }
        }else {
            src = '../../../../../src/assets/img/toolbar/more.png';
        }
        var buttonHtml = '<div id=\"'+name+'Div\" style=\"width:25px; height:30px;line-height:30px; float:left;\"><img style=\"width:25px;\" src=\"'+src+'\"/></div>';
        if(!hasImage){
            buttonHtml = '<div id=\"'+name+'Div\" style=\"height:30px; float:left; margin-top:6px; font-family: '+actionType[0]+'; font-size: 14px; color: rgba(0,0,0,0.60);\">'+actionType[0]+'</div>';
            if(actionType == demo.FONT_COLOR || actionType == demo.LINK_COLOR){
                buttonHtml = '<div id=\"'+name+'Div\" style=\"height:30px; float:left; margin-top:6px; font-size: 14px; color: '+actionType[0]+';\">'+actionType[0]+'</div>';
            }
        }
        buttonHtml += '<div style=\"width:0; height: 0; float:left; margin:14px 0 0 7px; border-top:4px solid  rgba(0,0,0,0.50); border-left:4px solid transparent; border-right:4px solid transparent; \"></div>';
        $(buttonDiv).html(buttonHtml);
        $(buttonDiv).css('width', '56px');
        $(buttonDiv).css('height', '30px');
        $(buttonDiv).css('float', 'left');
        $(buttonDiv).css('margin-right', '0px');
        $(buttonDiv).css('padding', '0'); 
        
        buttonDiv.addEventListener('click', function(){
            var toggleDivNum = $('#'+name+'ItemDiv').length;
            $('.toggleButtonDiv').remove();
            var mask = '<div id="windowMask" unselectable="on" style="display:display;background:#000;filter:alpha(opacity=10);opacity:0;left:0px;top:0px;position:fixed;height:100%;width:100%;overflow:hidden;z-index:10000;"></div>';
            $('body').append(mask);
            $('#windowMask').on('click',function(){
                $('#windowMask').remove();
                $(".toggleButtonDiv").remove();
                // ngthis.showChangeLabelDiv = -1;
            })
            if(0 == toggleDivNum){
                var buttonDivY = $("#"+name+"Div").position().top;
                var buttonDivX = $("#"+name+"Div").position().left;
                var toggleButtonDiv = document.createElement('div');
                $(toggleButtonDiv).attr('id',name+'ItemDiv');
                $(toggleButtonDiv).attr('class','toggleButtonDiv');
                $(toggleButtonDiv).css('z-index',10001);
                $(toggleButtonDiv).css('position',"fixed");
                $(toggleButtonDiv).css('margin-left',buttonDivX-40+'px');
                $(toggleButtonDiv).css('margin-top',buttonDivY+18+'px');   
                $(toggleButtonDiv).css('background-color','transparent');
                var divWidth = 'link' == contextType ? '200px' : '130px';
                var toggleButtonDivHtml = '<div style="width:0; height:0; border-bottom:14px solid white; border-right:7px solid transparent; border-left:7px solid transparent; margin-left:45px; ">'
                        +'                 \n</div>\n<div style="width:'+divWidth+'; border:1px rgba(0,0,0,0.10); box-shadow:2px 2px 2px 2px rgba(0,0,0,0.10); backgroud-color: white;">'
                        +'                   \n<ul style="list-style: none; background-color:transparent; margin: 0; padding: 0;">';
                for(var i = 0; i < actionType.length; i++){
                    if(hasImage){
                        toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:'+divWidth+'; height:30px; line-height:30px;background: white; margin: 0; padding: 0;" onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                            +'                       \n<span style="width:30px; height:30px; background: none;  margin: 0; padding-left: 10px; ">'
                            +'                      \n<img style="width:20px; " src="../../../../../src/assets/img/toolbar/'+actionType[i]+name+'.png"/>'
                            +'                     \n</span>'
                            +'                   \n<span style="background: none;  margin: 0; padding-left: 10px; font-family: PingFangSC-Medium; font-size: 14px; color: rgba(0,0,0,0.60); letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                            +'                 \n</li>';
                    }else{
                        if('text' == contextType){
                            toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:130px; height:30px; background: white; margin: 0; padding-top: 10px; " onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                                +'                   \n<span style="background: none;  margin: 0 0 0 10px; padding: 0; font-family: '+actionZHType[i]+'; font-size: 14px; color: '+actionType[i]+'; letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                                +'                 \n</li>';
                        }else if('color' == contextType){
                            toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:130px; height:30px; background: white; margin: 0; padding-top: 10px; " onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                                +'                   \n<span style="background: none;  margin: 0 0 0 10px; padding: 0; font-family: '+actionZHType[i]+'; font-size: 14px; color: '+actionType[i]+'; letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                                +'                 \n</li>';
                        }else{
                            toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:130px; height:30px; background: white; margin: 0; padding-top: 10px; " onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                                +'                   \n<span style="background: none;  margin: 0 0 0 10px; padding: 0; font-family: '+actionZHType[i]+'; font-size: 14px; color: rgba(0,0,0,0.60); letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                                +'                 \n</li>';
                        }
                    }  
                }
                toggleButtonDivHtml += '\n</ul>\n</div>';
                $(toggleButtonDiv).html(toggleButtonDivHtml);
                div.appendChild(toggleButtonDiv);
                showMoreListStyle();
                $('.toggleButtonLi').each(function(index,element){
                    element.addEventListener('click',function(){
                        self.doAction(name,actionType[index]);
                    })
                })
            }
        }, false);
        div.appendChild(buttonDiv);
        return buttonDiv;
    },
    chooseToogleButton: function (name) {
        var actionList = new Array();
        var actionType = null;
        var actionZHType = null;
        var hasImage = true;
        var contextType = 'text';
        switch(name){
            case 'doAlign':
            actionType = demo.ALIGN_TYPE;
            actionZHType = demo.ALIGN_TYPE_ZH;
            break;
            case 'autoLayout':
            actionType = demo.LAYOUT_TYPE;
            actionZHType = demo.LAYOUT_TYPE_ZH;
            break;
            case 'changeFontType':
            actionType = demo.FONT_TYPE;
            hasImage = false;
            break;
            case 'changeFontSize':
            actionType = demo.FONT_SIZE;
            hasImage = false;
            break;
            case 'changeFontColor':
            actionType = demo.FONT_COLOR;
            hasImage = false;
            break;
            case 'changeLinkType':
            actionType = demo.LINK_TYPE;
            contextType = 'link';
            break;
            case 'changeLinkColor':
            actionType = demo.LINK_COLOR;
            hasImage = false;
            contextType = 'color';
            break;
            case 'changeLinkPattern':
            actionType = demo.LINK_PATTERN;
            actionZHType = demo.LINK_PATTERN_ZH;
            break;
            default:
            actionType = demo.ALIGN_TYPE;
            actionZHType = demo.ALIGN_TYPE_ZH;
            hasImage = true;
            contextType = 'text';
            break;
        }
        actionList.push(actionType);
        actionList.push(actionZHType);
        actionList.push(hasImage);
        actionList.push(contextType);
        return actionList;
    },
    addDraggableButton: function (div, name, src, className) {
        var image = null;
        if("demo.normalImg" == className){
            image = div.firstElementChild;
            image.setAttribute('width', '50px');
            image.setAttribute('height', '50px');
        }else{
            image = new Image();
            image.setAttribute('width', '25px');
            image.setAttribute('height', '25px');
            image.style.padding = '4px 4px 4px 4px';
            src = config.webServer.substring(0,config.webServer.length-1) + src;
        }
        var id = $(div).attr('id');
        image.setAttribute('title', name);
        image.setAttribute('draggable', 'true');
        image.style.cursor = 'move';
        image.style.verticalAlign = 'center';
        demo.Util.registerImage(src, true);
        image.setAttribute('src', src);
        var isSelected = true;
        image.addEventListener('click', function (e) {
            if(e.which==1&&e.ctrlKey==true&&isSelected){
                image.parentElement.parentElement.parentElement.style.backgroundColor = '#F0F0F0';
                isSelected = false;
                image.setAttribute("class","selectedImg");
            }else{
                image.parentElement.parentElement.parentElement.style.backgroundColor = '#FFFFFF';
                isSelected = true;
                image.setAttribute("class","");
            }
        });
        image.addEventListener('dragstart', function (e) {
            var srcs = "", names = "", ids = "";
            //拖动模型
            if("moduleImgDiv" == image.parentElement.getAttribute("class")){
                if(0<$(".moduleImgDiv").parent().parent().find("span[class='instanceImgDiv']").length){
                    $(".moduleImgDiv").parent().parent().find("span[class='instanceImgDiv']").find('img').attr("class","selectedImg");
                }else{
                    alertMsg("请先展开模型实例！");
                    return;
                }
            }
            
            $(".selectedImg").each(function(index,element){
                if($(".selectedImg").length>1&&index<$(".selectedImg").length-1){
                    srcs += $(element).attr("src")+"%%";
                    names += $(element).attr("title")+"%%";
                    ids += $(element).parent().attr("id")+",";
                }else{
                    e.dataTransfer.effectAllowed = 'copy';
                    srcs += $(element).attr("src");
                    names += $(element).attr("title");
                    ids += $(element).parent().attr("id");
                }
            })
            e.dataTransfer.setData('Text', 'className:twaver.Node');
            e.dataTransfer.setData('Image', 'image:' + (!srcs?src:srcs));
            e.dataTransfer.setData('nodeName',!names?name:names);
            e.dataTransfer.setData('id',!ids?id:ids);
        }, false);
        div.appendChild(image);
        return image;
    },

    //添加节点单击是出现的详情展示
    NodeDetailInfo(pageX, pageY, toolTip) {
        if(arguments.length == 0) {
            $(".node-detail-info").remove();
        }else {
            if($(".node-detail-info")) {
                $(".node-detail-info").remove();
            }
            var divBox = document.createElement("div");
            $("body").append(divBox)
            
            var element = $("#moduleInstanceTopology .modal-dialog")
            if(element.length == 0) {
                element = $("#topologyRelation")
            }
            var offsetLeftPosition = element.offset();
            var moduleWidth = element.width();
            $(divBox).addClass("node-detail-info");
            // var isExit = $("#contextMunePlugin");
            if(offsetLeftPosition.left + moduleWidth < $(divBox).width() + pageX ) {
                pageX = pageX - $(divBox).width() - 36;
            }else {
                pageX = pageX + 36
            }
            pageY = pageY - $(divBox).height() / 2
            $(divBox).css({"left": pageX,"top": pageY});
            $(".node-detail-info").css({
                "transition": "height 0.5s"
            })
            var title = "<div style='width:100%;height:28px;background-color:#ccc;border:1px solid #999;text-align:center;line-height:28px;'>实例详情</div>"
            $(divBox).html(title + toolTip)
            // $(divBox).html(toolTip)
        }
        
        
    },
    
    addCheckBox: function (div, checked, name, callback) {
        var checkBox = document.createElement('input');
        checkBox.id = name;
        checkBox.type = 'checkbox';
        checkBox.style.padding = '4px 4px 4px 4px';
        checkBox.checked = checked;
        if (callback) checkBox.addEventListener('click', callback, false);
        div.appendChild(checkBox);
        var label = document.createElement('label');
        label.htmlFor = name;
        label.innerHTML = name;
        div.appendChild(label);
        return checkBox;
    },
    addInteractionComboBox: function (div, network, interaction) {
        var items = ['Default-Live', 'Default-Lazy', 'Edit-Live', 'Edit-Lazy', 'Magnify', 'None'];
        var callback = function () {
            if (this.value === 'Default-Live') {
                network.setDefaultInteractions();
            } else if (this.value === 'Default-Lazy') {
                network.setDefaultInteractions(true);
            } else if (this.value === 'Edit-Live') {
                network.setEditInteractions();
            } else if (this.value === 'Edit-Lazy') {
                network.setEditInteractions(true);
            } else if (this.value === 'Magnify') {
                network.setMagnifyInteractions();
            } else if (this.value === 'None') {
                network.setInteractions(null);
            }
        };
        return demo.Util.addComboBox(div, items, callback, interaction);
    },
    addComboBox: function (div, items, callback, value) {
        var comboBox = document.createElement('select');
        comboBox.style.verticalAlign = 'top';
        items.forEach(function (item) {
            var option = document.createElement('option');
            option.appendChild(document.createTextNode(item));
            option.setAttribute('value', item);
            comboBox.appendChild(option);
        });

        if (callback) {
            comboBox.addEventListener('change', callback, false);
        }

        if (value) {
            comboBox.value = value;
        }
        div.appendChild(comboBox);
        return comboBox;
    },
    addInput: function (div, value, name, callback) {
        var input = document.createElement('input');
        input.id = name;
        input.value = value;
        input.addEventListener('keydown', function (e) {
            if (e.keyCode == 13) {
                callback(input.value);
            }
        }, false);
        var label = document.createElement('label');
        label.htmlFor = name;
        label.innerHTML = name;
        div.appendChild(label);
        div.appendChild(input);
        return input;
    },
    randomInt: function (n) {
        return Math.floor(Math.random() * n);
    },
    randomColor: function () {
        var r = demo.Util.randomInt(255);
        var g = demo.Util.randomInt(255);
        var b = demo.Util.randomInt(255);
        return '#' + demo.Util._formatNumber((r << 16) | (g << 8) | b);
    },
    createColor: function (rgb, a) {
        if (typeof rgb == 'string' && rgb.indexOf('#') == 0) {
            rgb = parseInt(rgb.substring(1, rgb.length), 16);
        }
        var r = (rgb >> 16) & 0xFF;
        var g = (rgb >> 8) & 0xFF;
        var b = rgb & 0xFF;
        return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
    },
    _formatNumber: function (value) {
        var result = value.toString(16);
        while (result.length < 6) {
            result = '0' + result;
        }
        return result;
    },
    _addProperty: function (box, propertyName, category, name, proprtyType) {
        var property = new twaver.Property();
        property.setCategoryName(category);
        if (!name) {
            name = demo.Util._getNameFromPropertyName(propertyName);
        }
        property.setName(name);
        property.setEditable(true);
        property.setPropertyType(proprtyType);
        property.setPropertyName(propertyName);

        var valueType;
        if (proprtyType === 'style') {
            valueType = twaver.SerializationSettings.getStyleType(propertyName);
        } else if (proprtyType === 'client') {
            valueType = twaver.SerializationSettings.getClientType(propertyName);
        } else {
            valueType = twaver.SerializationSettings.getPropertyType(propertyName);
        }
        if (valueType) {
            property.setValueType(valueType);
        }

        box.add(property);
        return property;
    },
    _getNameFromPropertyName: function (propertyName) {
        var names = propertyName.split('.');
        var name = '';
        for (var i = 0; i < names.length; i++) {
            if (names[i].length > 0) {
                name += names[i].substring(0, 1).toUpperCase() + names[i].substring(1, names[i].length);
            }
            if (i < names.length - 1) {
                name += ' ';
            }
        }
        return name;
    },
    formatDate: function (date, format) {
        var o = {
            'M+': date.getMonth() + 1,
            'd+': date.getDate(),
            'h+': date.getHours(),
            'm+': date.getMinutes(),
            's+': date.getSeconds(),
            'q+': Math.floor((date.getMonth() + 3) / 3),
            'S': date.getMilliseconds()
        };
        if (/(y+)/.test(format))
            format = format.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp('(' + k + ')').test(format))
                format = format.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)));
        return format;
    },
    getPropertyName: function (e) {
        var name = e.property;
        if (name.indexOf('C:') == 0) {
            return name.substring(2, name.length);
        }
        if (name.indexOf('S:') == 0) {
            return name.substring(2, name.length);
        }
        return name;
    },
    align: function (elements, alignType) {
        if (!alignType) {
            throw new Error("align type can't be null");
        }
        elements = demo.Util._checkAndFilter(elements);
        if (elements == null) {
            return;
        }
        var bounds = demo.Util._getBounds(elements);
        if (bounds == null || bounds.x == Number.MAX_VALUE) {
            return;
        }
        alignType = alignType.toLowerCase();
        elements.forEach(function (node, index, array) {
            if (!(node instanceof twaver.Node)) {
                return;
            }
            var x = node.getX();
            var y = node.getY();
            switch (alignType) {
                case 'left':
                    x = bounds.x;
                    break;
                case 'right':
                    x = bounds.x + bounds.width - node.getWidth();
                    break;
                case 'top':
                    y = bounds.y;
                    break;
                case 'bottom':
                    y = bounds.y + bounds.height - node.getHeight();
                    break;
                case 'horizontalcenter':
                    x = bounds.x + (bounds.x + bounds.width - bounds.x - node.getWidth()) / 2;
                    break;
                case 'verticalcenter':
                    y = bounds.y + (bounds.y + bounds.height - bounds.y - node.getHeight()) / 2;
                    break;
            }
            node.setLocation(x, y);
        });
    },
    evenSpace: function (elements, isHorizontal, isEvenGap) {
        if (!isEvenGap) {
            isEvenGap = true;
        }
        elements = demo.Util._checkAndFilter(elements);
        if (elements == null) {
            return;
        }
        var bounds = demo.Util._getBounds(elements);
        if (bounds == null || bounds.x == Number.MAX_VALUE) {
            return;
        }
        elements.sort(function (item1, item2) {
            return isHorizontal ? (item1.getX() - item2.getX()) : (item1.getY() - item2.getY());
        });

        var count = elements.length;
        var lastItem = elements[count - 1];
        var gap;
        if (isEvenGap) {
            var realSize = 0;
            elements.forEach(function (item, index, array) {
                realSize += isHorizontal ? item.getWidth() : item.getHeight();
            });
            gap = ((isHorizontal ? bounds.width : bounds.height) - realSize) / (count - 1);
        } else {
            gap = (isHorizontal ? (bounds.width - lastItem.getWidth()) : (bounds.height - lastItem.getHeight())) / (count - 1);
        }
        var currentLocation = isHorizontal ? bounds.x : bounds.y;

        elements.forEach(function (node, index, array) {
            if (!(node instanceof twaver.Node)) {
                return;
            }
            if (isHorizontal) {
                node.setLocation(currentLocation + index * gap, node.getY());
            } else {
                node.setLocation(node.getX(), currentLocation + index * gap);
            }
            if (isEvenGap) {
                currentLocation += isHorizontal ? node.getWidth() : node.getHeight();
            }
        });
    },
    createLoadingImg(eleID, self, isShow) {
            var div = document.createElement("div");
            $(div).addClass("loading-img");
            var width = $(eleID).find("canvas").width()
            var height = $(eleID).find("canvas").height();
            $(div).css({
                "height": height,
                "width": width,
                "position": "absolute",
                "backgroundColor":"rgba(0,0,0,.1)",
                "bottom": "0",
                "left": "50%",
                "transform": "translate(-50%)",
                "display": isShow
            })
            var img = '<div class="loader">'
            for(var i = 0; i < 8; i++) {
                img += "<div class='side'></div>"
            }
            img += "</div>"
            $(div).html(img)
            $(eleID).append(div)
        
       
    },
    _checkAndFilter: function (elements) {
        if (!elements || elements.length == 0) {
            return null;
        }
        elements = elements.filter(function (item, index, array) {
            return item instanceof twaver.Node;
        });
        if (elements.length <= 1) {
            return null;
        }
        return elements;
    },
    _getBounds: function (elements) {
        var xMin = Number.MAX_VALUE;
        var xMax = Number.MIN_VALUE;
        var yMin = Number.MAX_VALUE;
        var yMax = Number.MIN_VALUE;

        elements.forEach(function (node, index, array) {
            if (node instanceof twaver.Node) {
                var x = node.getX();
                xMin = Math.min(x, xMin);
                var width = node.getWidth();
                xMax = Math.max(x + width, xMax);
                var y = node.getY();
                yMin = Math.min(y, yMin);
                var height = node.getHeight();
                yMax = Math.max(y + height, yMax);
            }
        });
        return { x: xMin, y: yMin, width: xMax - xMin, height: yMax - yMin };
    },
    initPropertySheet: function (sheet) {
        sheet.setEditable(true);
        var sheetBox = sheet.getPropertyBox();

        var EnumInfoFunction = function (data) {
            if (data instanceof twaver.Node) {
                return demo.NODE_ATTACHMENT_POSITION_TYPE;
            } else if (data instanceof twaver.Link) {
                return demo.LINK_ATTACHMENT_POSITION_TYPE;
            }
        };

        var isElementVisible = function (data) {
            return data instanceof twaver.Element;
        };
        var addElementProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Basic', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addElementProperty('id', 'accessor', false);
        addElementProperty('name', 'accessor', true);
        addElementProperty('icon', 'accessor', true);
        addElementProperty('toolTip', 'accessor', true);
        addElementProperty('parent', 'accessor', false);
        addElementProperty('layerId', 'accessor', true);
        addElementProperty('whole.alpha');
        addElementProperty('network.label');
        addElementProperty('inner.color');

        var addLabelProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Label', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addLabelProperty('label.alpha');
        addLabelProperty('label.color');
        addLabelProperty('label.font',true);
        addLabelProperty('label.position').setEnumInfo(EnumInfoFunction);
        addLabelProperty('label.direction').setEnumInfo(demo.ATTACHMENT_DIRECTION_TYPE);
        addLabelProperty('label.corner.radius');
        addLabelProperty('label.pointer.length');
        addLabelProperty('label.pointer.width');
        addLabelProperty('label.xoffset');
        addLabelProperty('label.yoffset');
        addLabelProperty('label.padding');
        addLabelProperty('label.padding.left');
        addLabelProperty('label.padding.right');
        addLabelProperty('label.padding.top');
        addLabelProperty('label.padding.bottom');
        addLabelProperty('label.fill');
        addLabelProperty('label.fill.color');
        addLabelProperty('label.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addLabelProperty('label.gradient.color');
        addLabelProperty('label.outline.width');
        addLabelProperty('label.outline.color');
        addLabelProperty('label.cap').setEnumInfo(demo.CAP_TYPE);
        addLabelProperty('label.join').setEnumInfo(demo.JOIN_TYPE);
        addLabelProperty('label.shadowable');

        var addSelectProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Select', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addSelectProperty('select.style').setEnumInfo(demo.SELECT_TYPE);
        addSelectProperty('select.color');
        addSelectProperty('select.shape').setEnumInfo(demo.SHAPE_TYPE);
        addSelectProperty('select.width');
        addSelectProperty('select.padding');
        addSelectProperty('select.padding.left');
        addSelectProperty('select.padding.right');
        addSelectProperty('select.padding.top');
        addSelectProperty('select.padding.bottom');
        addSelectProperty('select.cap').setEnumInfo(demo.CAP_TYPE);
        addSelectProperty('select.join').setEnumInfo(demo.JOIN_TYPE);

        var addShadowProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Shadow', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addShadowProperty('shadow.color');
        addShadowProperty('shadow.xoffset');
        addShadowProperty('shadow.yoffset');
        addShadowProperty('shadow.blur');

        var addAlarmProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Alarm', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addAlarmProperty('alarm.alpha');
        addAlarmProperty('alarm.color');
        addAlarmProperty('alarm.font');
        addAlarmProperty('alarm.position').setEnumInfo(EnumInfoFunction);
        addAlarmProperty('alarm.direction').setEnumInfo(demo.ATTACHMENT_DIRECTION_TYPE);
        addAlarmProperty('alarm.corner.radius');
        addAlarmProperty('alarm.pointer.length');
        addAlarmProperty('alarm.pointer.width');
        addAlarmProperty('alarm.xoffset');
        addAlarmProperty('alarm.yoffset');
        addAlarmProperty('alarm.padding');
        addAlarmProperty('alarm.padding.left');
        addAlarmProperty('alarm.padding.right');
        addAlarmProperty('alarm.padding.top');
        addAlarmProperty('alarm.padding.bottom');
        addAlarmProperty('alarm.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addAlarmProperty('alarm.gradient.color');
        addAlarmProperty('alarm.outline.width');
        addAlarmProperty('alarm.outline.color');
        addAlarmProperty('alarm.cap').setEnumInfo(demo.CAP_TYPE);
        addAlarmProperty('alarm.join').setEnumInfo(demo.JOIN_TYPE);
        addAlarmProperty('alarm.shadowable');

        var addIconsProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Icons', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addIconsProperty('icons.names');
        addIconsProperty('icons.colors');
        addIconsProperty('icons.position').setEnumInfo(EnumInfoFunction);
        addIconsProperty('icons.orientation').setEnumInfo(demo.ORIENTATION_TYPE);
        addIconsProperty('icons.xoffset');
        addIconsProperty('icons.yoffset');
        addIconsProperty('icons.xgap');
        addIconsProperty('icons.ygap');

        var isNodeVisible = function (data) {
            return data instanceof twaver.Node;
        };
        var addNodeProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Node', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isNodeVisible;
            return property;
        };
        addNodeProperty('image', 'accessor', true);
        addNodeProperty('x', 'accessor', true).setValueType('number');
        addNodeProperty('y', 'accessor', true).setValueType('number');
        addNodeProperty('width', 'accessor', true);
        addNodeProperty('height', 'accessor', true);
        addNodeProperty('body.type').setEnumInfo(demo.BODY_TYPE);
        addNodeProperty('angle', 'accessor', true);

        var addImageProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Image', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isNodeVisible;
            return property;
        };
        addImageProperty('image.padding');
        addImageProperty('image.padding.left');
        addImageProperty('image.padding.right');
        addImageProperty('image.padding.top');
        addImageProperty('image.padding.bottom');

        var addVectorProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Vector', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isNodeVisible;
            return property;
        };
        addVectorProperty('vector.shape').setEnumInfo(demo.SHAPE_TYPE);
        addVectorProperty('vector.fill');
        addVectorProperty('vector.fill.color');
        addVectorProperty('vector.outline.width');
        addVectorProperty('vector.outline.pattern');
        addVectorProperty('vector.outline.color');
        addVectorProperty('vector.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addVectorProperty('vector.gradient.color');
        addVectorProperty('vector.padding');
        addVectorProperty('vector.padding.left');
        addVectorProperty('vector.padding.right');
        addVectorProperty('vector.padding.top');
        addVectorProperty('vector.padding.bottom');
        addVectorProperty('vector.cap').setEnumInfo(demo.CAP_TYPE);
        addVectorProperty('vector.join').setEnumInfo(demo.JOIN_TYPE);
        addVectorProperty('vector.deep');

        var isLinkVisible = function (data) {
            return data instanceof twaver.Link;
        };
        var addLinkProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Link', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isLinkVisible;
            return property;
        };
        addLinkProperty('fromNode', 'accessor', false);
        addLinkProperty('toNode', 'accessor', false);
        addLinkProperty('link.color');
        addLinkProperty('link.width');
        addLinkProperty('link.cap').setEnumInfo(demo.CAP_TYPE);
        addLinkProperty('link.join').setEnumInfo(demo.JOIN_TYPE);
        addLinkProperty('link.type').setEnumInfo(demo.LINK_TYPE);
        addLinkProperty('link.pattern');
        addLinkProperty('link.extend');
        addLinkProperty('link.control.point');
        addLinkProperty('link.bundle.id');
        addLinkProperty('link.bundle.enable');
        addLinkProperty('link.bundle.expanded');
        addLinkProperty('link.bundle.independent');
        addLinkProperty('link.bundle.offset');
        addLinkProperty('link.bundle.gap');
        addLinkProperty('link.looped.gap');
        addLinkProperty('link.looped.direction').setEnumInfo(demo.DIRECTION_TYPE);
        addLinkProperty('link.looped.type').setEnumInfo(demo.LINK_LOOPED_TYPE);
        addLinkProperty('link.from.position').setEnumInfo(demo.POSITION_TYPE);
        addLinkProperty('link.from.xoffset');
        addLinkProperty('link.from.yoffset');
        addLinkProperty('link.from.at.edge');
        addLinkProperty('link.to.position').setEnumInfo(demo.POSITION_TYPE);
        addLinkProperty('link.to.xoffset');
        addLinkProperty('link.to.yoffset');
        addLinkProperty('link.to.at.edge');
        addLinkProperty('link.split.by.percent');
        addLinkProperty('link.split.percent');
        addLinkProperty('link.split.value');
        addLinkProperty('link.corner').setEnumInfo(demo.LINK_CORNER_TYPE);
        addLinkProperty('link.xradius');
        addLinkProperty('link.yradius');
        addLinkProperty('link.flow');
        addLinkProperty('link.flow.converse');
        addLinkProperty('link.flow.stepping');
        addLinkProperty('link.flow.color');

        var addLinkHandleProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Link Handle', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isLinkVisible;
            return property;
        };
        addLinkHandleProperty('link.handler.alpha');
        addLinkHandleProperty('link.handler.color');
        addLinkHandleProperty('link.handler.font');
        addLinkHandleProperty('link.handler.position').setEnumInfo(EnumInfoFunction);
        addLinkHandleProperty('link.handler.direction').setEnumInfo(demo.ATTACHMENT_DIRECTION_TYPE);
        addLinkHandleProperty('link.handler.corner.radius');
        addLinkHandleProperty('link.handler.pointer.length');
        addLinkHandleProperty('link.handler.pointer.width');
        addLinkHandleProperty('link.handler.xoffset');
        addLinkHandleProperty('link.handler.yoffset');
        addLinkHandleProperty('link.handler.padding');
        addLinkHandleProperty('link.handler.padding.left');
        addLinkHandleProperty('link.handler.padding.right');
        addLinkHandleProperty('link.handler.padding.top');
        addLinkHandleProperty('link.handler.padding.bottom');
        addLinkHandleProperty('link.handler.fill');
        addLinkHandleProperty('link.handler.fill.color');
        addLinkHandleProperty('link.handler.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addLinkHandleProperty('link.handler.gradient.color');
        addLinkHandleProperty('link.handler.outline.width');
        addLinkHandleProperty('link.handler.outline.color');
        addLinkHandleProperty('link.handler.cap').setEnumInfo(demo.CAP_TYPE);
        addLinkHandleProperty('link.handler.join').setEnumInfo(demo.JOIN_TYPE);
        addLinkHandleProperty('link.handler.shadowable');

        var addLinkArrowProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Link Arrow', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isLinkVisible;
            return property;
        };
        addLinkArrowProperty('fromArrow');        
        addLinkArrowProperty('arrow.from');
        addLinkArrowProperty('arrow.from.fill');
        addLinkArrowProperty('arrow.from.shape').setEnumInfo(demo.ARROW_SHAPE_TYPE);
        addLinkArrowProperty('arrow.from.color');
        addLinkArrowProperty('arrow.from.xoffset');
        addLinkArrowProperty('arrow.from.yoffset');
        addLinkArrowProperty('arrow.from.width');
        addLinkArrowProperty('arrow.from.height');
        addLinkArrowProperty('arrow.from.outline.color');
        addLinkArrowProperty('arrow.from.outline.width');
        addLinkArrowProperty('arrow.from.at.edge');

        addLinkArrowProperty('toArrow');
        addLinkArrowProperty('arrow.to');
        addLinkArrowProperty('arrow.to.fill');
        addLinkArrowProperty('arrow.to.shape').setEnumInfo(demo.ARROW_SHAPE_TYPE);
        addLinkArrowProperty('arrow.to.color');
        addLinkArrowProperty('arrow.to.xoffset');
        addLinkArrowProperty('arrow.to.yoffset');
        addLinkArrowProperty('arrow.to.width');
        addLinkArrowProperty('arrow.to.height');
        addLinkArrowProperty('arrow.to.outline.color');
        addLinkArrowProperty('arrow.to.outline.width');
        addLinkArrowProperty('arrow.to.at.edge');

        var isFollowerVisible = function (data) {
            return data instanceof twaver.Follower;
        };
        var addFollowerProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Follower', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isFollowerVisible;
            return property;
        };
        addFollowerProperty('host', 'accessor', false);
        addFollowerProperty('follower.row.index');
        addFollowerProperty('follower.column.index');
        addFollowerProperty('follower.row.span');
        addFollowerProperty('follower.column.span');
        addFollowerProperty('follower.padding');
        addFollowerProperty('follower.padding.left');
        addFollowerProperty('follower.padding.right');
        addFollowerProperty('follower.padding.top');
        addFollowerProperty('follower.padding.bottom');

        var isGroupVisible = function (data) {
            return data instanceof twaver.Group;
        };
        var addGroupProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Group', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isGroupVisible;
            return property;
        };
        addGroupProperty('expanded', 'accessor', true);
        addGroupProperty('group.shape').setEnumInfo(demo.SHAPE_TYPE);
        addGroupProperty('group.fill');
        addGroupProperty('group.fill.color');
        addGroupProperty('group.outline.width');
        addGroupProperty('group.outline.color');
        addGroupProperty('group.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addGroupProperty('group.gradient.color');
        addGroupProperty('group.padding');
        addGroupProperty('group.padding.left');
        addGroupProperty('group.padding.right');
        addGroupProperty('group.padding.top');
        addGroupProperty('group.padding.bottom');
        addGroupProperty('group.cap').setEnumInfo(demo.CAP_TYPE);
        addGroupProperty('group.join').setEnumInfo(demo.JOIN_TYPE);
        addGroupProperty('group.deep');

        var isGridVisible = function (data) {
            return data instanceof twaver.Grid;
        };
        var addGridProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Grid', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isGridVisible;
            return property;
        };
        addGridProperty('grid.row.count');
        addGridProperty('grid.column.count');
        addGridProperty('grid.row.percents');
        addGridProperty('grid.column.percents');
        addGridProperty('grid.border');
        addGridProperty('grid.border.left');
        addGridProperty('grid.border.right');
        addGridProperty('grid.border.top');
        addGridProperty('grid.border.bottom');
        addGridProperty('grid.padding');
        addGridProperty('grid.padding.left');
        addGridProperty('grid.padding.right');
        addGridProperty('grid.padding.top');
        addGridProperty('grid.padding.bottom');
        addGridProperty('grid.fill');
        addGridProperty('grid.fill.color');
        addGridProperty('grid.deep');
        addGridProperty('grid.cell.deep');

        var isShapeLinkVisible = function (data) {
            return data instanceof twaver.ShapeLink;
        };
        var addShapeLinkProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'ShapeLink', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isShapeLinkVisible;
            return property;
        };
        addShapeLinkProperty('points', 'accessor', false);
        addShapeLinkProperty('shapelink.type').setEnumInfo(demo.SHAPELINK_TYPE);

        var isShapeNodeVisible = function (data) {
            return data instanceof twaver.ShapeNode;
        };
        var addShapeNodeProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'ShapeNode', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isShapeNodeVisible;
            return property;
        };
        addShapeNodeProperty('points', 'accessor', false);
        addShapeNodeProperty('segments', 'accessor', false);
        addShapeNodeProperty('shapenode.closed');

        var isBusVisible = function (data) {
            return data instanceof twaver.Bus;
        };
        var addBusProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Bus', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isBusVisible;
            return property;
        };
        addBusProperty('bus.style').setEnumInfo(demo.BUS_STYLE_TYPE);
    },

    _createElement: function (network, className, centerLocation, imageSrc, vectorShape, data) {
        var element = null;
        if (data) {
            var nodeNames = data.getData('nodeName').split("%%");
            var ids = data.getData('id').split(",");
            var imageName0 = imageSrc.split("%%")[0];
            nodeNames.forEach(function(value,index){
                var nodeNames = value;
                var id = 0 == ids[index].indexOf('normalImgID_') ? null : ids[index];
                var nodeName = value;
                if(network.getElementBox().containsById (id)){
                    alertMsg("当前实例已存在，请选择其他节点！");
                    return;
                }
                if (id == '-1') return;
                var type = data.getData('type');
                if (id) element = twaver.Util.newInstance(className,id);
                else element = twaver.Util.newInstance(className);
                if (nodeName) element.setName(nodeName);
                if (id) element.setClient('id', id);
                if (type) element.setClient('type', type);
                element.setStyle('lable.font', '12px Arial');
                element.setStyle('lable.color', 'black');
                
                if (imageName0) {
                    var imageName = demo.Util.getImageName(imageName0);
                    var imageSrc = config.webServer+'icons/' + imageName+'.png';
                    demo.Util.registerImage(imageSrc, true);
                    if (imageName != 'node_icon')
                        element.setImage(imageName);
                }
                if (vectorShape) {
                    element.setStyle('body.type', 'vector');
                    element.setStyle('vector.shape', vectorShape);
                }
                if(index > 0){
                    centerLocation.y = centerLocation.y+120;
                }
                element.setCenterLocation(centerLocation);
                element.setParent(network.getCurrentSubNetwork());
                network.getElementBox().add(element);
                network.getElementBox().getSelectionModel().setSelection(element);
            })          
        }       
    },
    isFullScreenSupported: function () {
        var docElm = document.documentElement;
        return docElm.requestFullscreen || docElm.webkitRequestFullScreen || docElm.mozRequestFullScreen;
    },
    toggleFullscreen: function () {
        if (demo.Util.isFullScreenSupported()) {
            var fullscreen = document.fullscreen || document.mozFullScreen || document.webkitIsFullScreen;
            if (!fullscreen) {
                var docElm = document.documentElement;
                if (docElm.requestFullscreen) { 
                    docElm.requestFullscreen();
                } else if (docElm.webkitRequestFullScreen) {
                    docElm.webkitRequestFullScreen(Element.ALLOW_KEYBOARD_INPUT);
                } else if (docElm.mozRequestFullScreen) {
                    docElm.mozRequestFullScreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.mozCancelFullScreen) {
                    document.mozCancelFullScreen();
                } else if (document.webkitCancelFullScreen) {
                    document.webkitCancelFullScreen();
                }
            }
        }
    },
    addDbButton(ele, self) {
        var params = self.params
        console.log(params)
        var _this = this;
        var buttonDiv = document.createElement("div");
        $(buttonDiv).css({
            "margin-top": "-10px",
            "position": "absolute",
            "right": "0",
            "height": "44px",
            "padding": "8px",
             "margin-right": "30px"
        })
        var btn = "<button class='export-btn share-topo' data-topoid='topoID' style='margin-right:20px'>分享</button>" +
        "<button  class='push-btn publish-topo' data-topoid='topoID'>发布</button>"
        $(buttonDiv).html(btn)
        ele.appendChild(buttonDiv); 
        var box = document.createElement("div");
        $(box).css({
            "width": "400px",
            "backgroundColor": "rgb(242, 242, 242)",
            "position": "absolute",
            "top": "44px",
            "right": "-400px",
            "display": "none",
            "opacity": "0"
        })
        $(ele).on("click", ".share-topo", function() {
            $.ajax({
                url: config.webServer + "maintainGroup/getMaintainGroupList.do?",
                xhrFields:{withCredentials:true},
                type: "post",
                data: {
                    inThisGroup: true,
                    pageSize: 9999
                },
                success: function(data) {
                    if(data.code === "000000") {
                        console.log(data)
                        var arr = data.data.resultSet;
                        var data = [];
                        var btnBox = "<button class='btn btn-info close-box' data-topoid='topoID' style='height:28px; margin:0 10px;background:#007BD4;line-height: 1'>取消</button>" +
                        "<button  class='btn btn-info send-share-message' data-topoid='topoID' style='height:28px; background:#007BD4;line-height: 1'>确定</button>"
            
                        $(box).show().stop().animate({
                            right: "0",
                            opacity: "1"
                        }, 500);
                        var select = "<div style='height: 44px; background-color:rgb(58, 110, 255);width:100%;color:white;font-size:14px;line-height:44px;text-align:center;'>分享至维护组</div><div style='padding:20px 10%;width: 100%;'><select id='e9'>" 
                        for(var i = 0; i < arr.length; i++) {
                            data.push({id: arr[i].maintainGroupID, tag: arr[i].groupName})
                            select += "<option data-id=" + arr[i].maintainGroupID +" value='" + arr[i].maintainGroupID +"'>" + arr[i].groupName + "</option>"
                        }
                        select += "</select></div>" + "<div class='pull-right' style='width:40%;padding:20px 0;'>" + btnBox + "</div>"
                        $(box).html(select);
                        var id = [];
                        var arrlist = arr.filter(function(v, i) {
                            return params.groupID.indexOf(v.maintainGroupID) > -1
                        });
                        
                        for(var i = 0; i < arrlist.length; i++) {
                            id.push(arrlist[i].maintainGroupID)
                        }
                        var oMuneIcon = $("#e9").select2({
                            width: "100%",
                            multiple: true,
                        });
                        oMuneIcon.val(id).trigger("change")
                    }
                },
                dataType: "json"
            })
        })
        $(ele).on("click", ".close-box", function() {
            $(box).stop().animate({ right: "-400"}, 500, function() {
                $(box).hide()
            })
        })
        $(ele).on("click", ".send-share-message", function() {
            var paramID = $("#e9").select2("val");
            $.ajax({
                url: config.webServer + "consumeGraph/modifyConsumeGraph.do?",
                type: "post",
                xhrFields:{withCredentials:true},
                data: {"consumeGraphID": params.consumeGraphID, "groupID": paramID.join(",")},
                success: function (e) {
                    if (e.code == '000000') {
                        swal("分享成功", "请继续操作！", "success")
                    } else {
                        swal("分享失败", "请继续操作！", "error")
                    }
                    $(box).stop().animate({right: "-400"}, 500, function() {
                        $(box).hide()
                    })
                },
                dataType: "json"
            })
        })
        $(ele).on("click", ".publish-topo", function() {
            if($(box)) {
                $(box).stop().animate({right: "-400"}, 500, function() {
                    $(box).hide()
                })
            }
            swal({
                title: '确定要发布吗？',
                type: "warning",
                showCancelButton: true,
                confirmButtonClass: "btn-info",
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                closeOnConfirm: false,
                closeOnCancel: true
            },
                function (isConfirm) {
                    if(isConfirm) {
                        $.ajax({
                            url: config.webServer + "consumeGraph/modifyConsumeGraph.do?",
                            type: "post",
                            xhrFields:{withCredentials:true},
                            data: {"isIssued": 1, "consumeGraphID": params.consumeGraphID},
                            success: function (e) {
                                if (e.code == '000000') {
                                    setTimeout(function() {
                                        swal("发布成功", "请继续操作！", "success")
                                    }, 0)
                                    
                                } else {
                                    swal("发布失败", "请继续操作！", "success")
                                }
                            },
                            dataType: "json"
                        })
                    }
                })
        })
        ele.appendChild(box)
        return buttonDiv;
    },
    renderToolTip(data) {
        // var toolTipObject = data;
        if(data) {
            var n = 0;
            var toolTipX = "<span class='tooltip-detail-property' >模型名称：</span>"  + "<span class='tooltip-detail-value'>" + data.moduleName + "</span><br>" + 
                        "<span class='tooltip-detail-property' >实例名称：</span>"  + "<span class='tooltip-detail-value'>" + data.名称 + "</span><br>"
            for(var key in data) {
                if(key.indexOf("ID") == -1 
                    && key.indexOf("imagePath") == -1
                    && key.indexOf("name2") == -1
                    && key.indexOf("名称") == -1 && key.indexOf("moduleName") == -1
                ) {
                    toolTipX += "<span class='tooltip-detail-property' >" + key + "：</span>"  + "<span class='tooltip-detail-value'>" + data[key] + "</span><br>"
                    n++
                }
                if(n >= 14) {
                    n = 0;
                    break;
                }
            }
        }
        return toolTipX;
    }
};
demo.SHAPE_TYPE = ['rectangle', 'oval', 'roundrect', 'star', 'triangle', 'circle', 'hexagon', 'pentagon', 'diamond'];
demo.GRADIENT_TYPE = ['linear.east', 'linear.north', 'linear.northeast', 'linear.northwest', 'linear.south', 'linear.southeast', 'linear.southwest', 'linear.west', 'none', 'radial.center', 'radial.east', 'radial.north', 'radial.northeast', 'radial.northwest', 'radial.south', 'radial.southeast', 'radial.southwest', 'radial.west', 'spread.antidiagonal', 'spread.diagonal', 'spread.east', 'spread.horizontal', 'spread.north', 'spread.south', 'spread.vertical', 'spread.west'];
demo.DIRECTION_TYPE = ['northwest', 'north', 'northeast', 'east', 'west', 'south', 'southwest', 'southeast'];
demo.ATTACHMENT_DIRECTION_TYPE = ['aboveleft', 'aboveright', 'belowleft', 'belowright', 'leftabove', 'leftbelow', 'rightabove', 'rightbelow', 'above', 'below', 'left', 'right'];
demo.POSITION_TYPE = ['topleft.topleft', 'top.top', 'topright.topright', 'right.right', 'left.left', 'bottom.bottom', 'bottomleft.bottomleft', 'bottomright.bottomright'];
demo.NODE_ATTACHMENT_POSITION_TYPE = ['hotspot',
    'topleft.topleft',
    'topleft.topright',
    'top.top',
    'topright.topleft',
    'topright.topright',
    'topleft',
    'top',
    'topright',
    'topleft.bottomleft',
    'topleft.bottomright',
    'top.bottom',
    'topright.bottomleft',
    'topright.bottomright',
    'left.left',
    'left',
    'left.right',
    'center',
    'right.left',
    'right',
    'right.right',
    'bottomleft.topleft',
    'bottomleft.topright',
    'bottom.top',
    'bottomright.topleft',
    'bottomright.topright',
    'bottomleft',
    'bottom',
    'bottomright',
    'bottomleft.bottomleft',
    'bottomleft.bottomright',
    'bottom.bottom',
    'bottomright.bottomleft',
    'bottomright.bottomright'];
demo.LINK_ATTACHMENT_POSITION_TYPE = ['hotspot',
    'from',
    'to',
    'topleft.topleft',
    'topleft.topright',
    'top.top',
    'topright.topleft',
    'topright.topright',
    'topleft',
    'top',
    'topright',
    'topleft.bottomleft',
    'topleft.bottomright',
    'top.bottom',
    'topright.bottomleft',
    'topright.bottomright',
    'left.left',
    'left',
    'left.right',
    'center',
    'right.left',
    'right',
    'right.right',
    'bottomleft.topleft',
    'bottomleft.topright',
    'bottom.top',
    'bottomright.topleft',
    'bottomright.topright',
    'bottomleft',
    'bottom',
    'bottomright',
    'bottomleft.bottomleft',
    'bottomleft.bottomright',
    'bottom.bottom',
    'bottomright.bottomleft',
    'bottomright.bottomright'];
demo.LINK_TYPE = ['arc', 'flexional', 'orthogonal', 'extend.top', 'extend.left', 'extend.bottom', 'extend.right'];
// demo.LINK_TYPE = ['arc', 'triangle', 'parallel', 'flexional', 'flexional.horizontal', 'flexional.vertical', 'orthogonal', 'orthogonal.horizontal', 'orthogonal.vertical', 'orthogonal.H.V', 'orthogonal.V.H', 'extend.top', 'extend.left', 'extend.bottom', 'extend.right'];
demo.LINK_COLOR = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'black', 'grey', 'pink'];
demo.LINK_PATTERN = ['solid', 'dash1', 'dash2', 'dash3', 'dash4', 'dash5'];
demo.LINK_PATTERN_ZH = ['实线', '虚线1', '虚线2', '虚线3', '虚线4', '虚线5'];
demo.LINK_LOOPED_TYPE = ['arc', 'rectangle'];
demo.LINK_CORNER_TYPE = ['none', 'round', 'bevel'];

demo.ALIGN_TYPE = ['left', 'right', 'top', 'bottom', 'horizontalcenter', 'verticalcenter', 'leftright','topbottom'];
demo.ALIGN_TYPE_ZH = ['左对齐', '右对齐', '顶部对齐', '底部对齐', '水平居中', '垂直居中', '横向分布','垂直分布'];
demo.LAYOUT_TYPE = ['round', 'hierarchic', 'symmetry'];
demo.LAYOUT_TYPE_ZH = ['环形布局', '层级布局', '有机布局'];
demo.FONT_TYPE = ['Arial', 'Courier New', 'Georgia', 'Helvetica', 'Impact', 'Lucida Console', 'Monaco', 'Tahoma', 'Time News Roman', 'Trebuchet MS', 'Verdana', '微软雅黑', '宋体', '黑体'];
demo.FONT_SIZE = ['12px', '14px', '16px', '18px', '24px', '30px', '36px'];
demo.FONT_COLOR = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'black', 'grey', 'pink'];
demo.FONT_PROPERTY = ['left', 'right', 'top', 'bottom', 'horizontalcenter', 'verticalcenter', 'leftright',];
demo.LINK_PROPERTY = ['left', 'right', 'top', 'bottom', 'horizontalcenter', 'verticalcenter', 'leftright',];
// demo.Util.addDraggableButton(this.toolbar, 'Create Text', 'text_icon.png', 'demo.Text');
// demo.Util.addDraggableButton(this.toolbar, 'Create Image', 'export.png', 'demo.Img');
demo.BUS_STYLE_TYPE = ['nearby', 'north', 'south', 'west', 'east'];
demo.SHAPELINK_TYPE = ['lineto', 'quadto', 'cubicto'];
demo.BODY_TYPE = ['none', 'default', 'vector', 'default.vector', 'vector.default'];
demo.SEGMENT_TYPE = ['moveto', 'lineto', 'quadto', 'cubicto'];
demo.CAP_TYPE = ['butt', 'round', 'square'];
demo.JOIN_TYPE = ['miter', 'round', 'bevel'];
demo.ORIENTATION_TYPE = ['top', 'left', 'bottom', 'right'];
demo.SELECT_TYPE = ['none', 'shadow', 'border'];
demo.ARROW_SHAPE_TYPE = ['arrow.standard', 'arrow.delta', 'arrow.diamond', 'arrow.short', 'arrow.slant', 'arrow.doubledelta', 'arrow.tee', 'arrow.box', 'arrow.dot', 'arrow.tail'];

demo.Text = function (id) {
    demo.Text.superClass.constructor.call(this, id);
    this.setStyle('body.type', 'none');
    this.setStyle('label.font', '10px Arail');
    this.setStyle('label.color', '#0000FF');
    this.setSize(0, 0);
    this.setName('双击以编辑');
};
twaver.Util.ext('demo.Text', twaver.Follower);
demo.Img = function (id) {
    demo.Img.superClass.constructor.call(this, id);
    this.setImage('gw');
    this.setName('图片描述');
    this.setSize(30, 30);
};
twaver.Util.ext('demo.Img', twaver.Follower);

TopologyEditor = function () {

};
twaver.Util.ext('TopologyEditor', Object, {
    init: function (params) {
        var self = this;
        this.params = params;
        this.box = new ElementBox();
        this.layerBox = this.box.getLayerBox();
        if(this.params.viewType == 'edit' || this.params.viewType == 'view' || this.params.viewType == 'viewInstance'){
            this.network = this.createDraggableNetwork(this.box,'vector');
            this.network.setZoomManager(new twaver.vector.PhysicalZoomManager(this.network,false));
        }else{
            this.network = this.createDraggableNetwork(this.box,'canvas');
        }
        this.network.setScrollBarVisible(false); 
        this.autoLayouter = new twaver.layout.AutoLayouter(this.box);
        this.autoLayouter.setRepulsion(2);
        this.autoLayouterType = 'round';
        this.tree = new Tree(this.box);
        this.sheet = new PropertySheet(this.box);
        this.network.setMinZoom(0.01)
        this.toolbar = document.createElement('div');
        this.isInit = false;
        this.viewModeBtns = new Array();
        this.editModeBtns = new Array();
        this.selectedNode = new Object();
        this.targetNodeID = '';
        this.level = 2;
        FlowLink = function () {
            FlowLink.superClass.constructor.apply(this, arguments);
            var self1 = this;
            this.animate = new twaver.Animate({
                from: 0,
                to: 15,
                repeat: Number.POSITIVE_INFINITY,
                reverse: false,
                onUpdate: function (value) {
                    var network = self1.getClient('network');
                    if(!network) return;
                    self1._styleMap["link.flow.offset"] = 15* value;
                    network.invalidateElementUI(self);
                },
                onDone: function () {

                }
            });
        };
        twaver.Util.ext(FlowLink, twaver.Link, {
            playAnimate:function(dur,speed){
                this.animate.dur = dur || 1;
                this.animate.play();
            }
        });

        self.network.setToolTipEnabled(false)

        if (!this.isInit) {
            // this.network.getView().style.backgroundColor = '#FDFDFD';
            twaver.Defaults.PROPERTYSHEET_EXPAND_CATEGORY = false;
            this.registerImages();

            //Serilize settings
            twaver.SerializationSettings.setClientType('type_id', 'string');
            twaver.SerializationSettings.setClientType('id', 'string');
            twaver.SerializationSettings.setStyleType('lable.font','string');
            twaver.SerializationSettings.setStyleType('lable.color','string');

            var index = 0;
            this.box.addDataBoxChangeListener(function (e) {
                if (e.kind === 'preAdd' && !twaver.Util.isDeserializing()) {
                    !e.data.getName() && e.data.setName(e.data.getClassName().substr(7) + ' ' + (++index));
                }
            });
            
            // this.network.getToolTip = function (data) {
            //     var currentNodeID = data._id;
            //     var toolTip = "";
            //     if(self.params.viewType !== "small") {
            //         self.getInstanceDetailInfo(currentNodeID, function(info) {
            //             var toolTipObject = info;
            //             if(toolTipObject) {
            //                 var n = 0;
            //                 toolTip += "<span style='display:inline-block;width:100px;text-align:right;white-space:nowrap'>模型名称：</span>"  + "<span style='display:inline-block;width:200px;text-align:left;white-space:nowrap'>" + toolTipObject.moduleName + "</span><br>" + 
            //                             "<span style='display:inline-block;width:100px;text-align:right;white-space:nowrap'>实例名称：</span>"  + "<span style='display:inline-block;width:200px;text-align:left;white-space:nowrap'>" + toolTipObject.名称 + "</span><br>"
            //                 for(var key in toolTipObject) {
            //                     if(key.indexOf("ID") == -1 
            //                         && key.indexOf("imagePath") == -1
            //                         && key.indexOf("name2") == -1
            //                         && key.indexOf("名称") == -1 && key.indexOf("moduleName") == -1
            //                     ) {
            //                         toolTip += "<span style='display:inline-block;width:100px;text-align:right;white-space:nowrap'>" + key + "：</span>"  + "<span style='display:inline-block;width:200px;text-align:left;white-space:nowrap'>" + toolTipObject[key] + "</span><br>"
            //                         n++
            //                     }
            //                     if(n >= 14) {
            //                         n = 0;
            //                         break;
            //                     }
            //                 }
            //             }
            //         })
            //     }
            //     return toolTip

            // };
            var labelClientX = 0, labelClientY = 0;
            this.network.getView().addEventListener('mousedown', function (e) {
                // console.log(self)
                labelClientX = e.clientX;
                labelClientY = e.clientY;
                if(!self.network.getElementBox().getSelectionModel().getLastData()) {
                    self.selectedNode = {}
                }
                //点击右键首先恢复默认鼠标点击事件，避免创建连线的点击事件与右键菜单冲突
                // console.log(e.clientX, e.clientY, e.which)
                if(e.which==3 ){
                    self.network.setDefaultInteractions();
                    if (self.params.viewType == 'edit'||self.params.viewType == 'new'||self.params.viewType == "viewInstance"){
                        $(e.target).unbind('contextmenu');
                        // console.log(self.params)
                        var target = self.network.hitTest(e);
                        
                        // console.log(target._element)
                        if (self.network.getElementBox().getSelectionModel().getLastData()) {
                            if (target instanceof twaver.vector.ElementUI) {
                                
                                var currentNodeId = self.network.getElementBox().getSelectionModel().getLastData()._id;
                                var currentNodeName = self.network.getElementBox().getSelectionModel().getLastData()._name;
                                
                                //定制右键菜单
                                var topologyJson = new twaver.JsonSerializer(self.box).serialize();
                                var relationshipNums = getRelationshipNum(currentNodeId,topologyJson);
                                var upRelationshipNum = 0;
                                var downRelationshipNum = 0;
                                if(null != relationshipNums && relationshipNums.relationshipNum.length>0){
                                    upRelationshipNum = Math.max.apply(null, relationshipNums.relationshipNum);
                                    downRelationshipNum = Math.min.apply(null, relationshipNums.relationshipNum);
                                }else{
                                    upRelationshipNum = downRelationshipNum = 0;
                                }
                                var rightKeyItems = new Array();
                                var curItem = "";
                                if(upRelationshipNum==0&&downRelationshipNum==0){
                                    curItem = '{"label":"当前实例未发现其他关系！"}';
                                    rightKeyItems.push(eval('('+curItem+')'));
                                }else{
                                    var $_target_Node_Id = target._element._id;
                                    if(upRelationshipNum>0){
                                        for(var i=1;i<=upRelationshipNum;i++){
                                            curItem = '{"label":"向上'+i+'级","action":'+function(i){self.getCurInstanceRelation(currentNodeId,i,"up")}+'}';
                                            rightKeyItems.push(eval('('+curItem+')'));
                                        }
                                        rightKeyItems.push(null);
                                    }
                                    if(downRelationshipNum<0){
                                        for(var i=1;i<=(-1)*downRelationshipNum;i++){
                                            curItem = '{"label":"向下'+i+'级","action":'+function(i){self.getCurInstanceRelation(currentNodeId,i,"down")}+'}';
                                            rightKeyItems.push(eval('('+curItem+')'));
                                        }
                                        rightKeyItems.push(null);
                                    }
                                    curItem = '{"label":"获取全部关系","action":'+function(){self.getCurInstanceRelation(currentNodeId,"all","all")}+'}';
                                    rightKeyItems.push(eval('('+curItem+')'));
                                }
                                $(e.target).contextPopup({
                                        title: '探索关系层级菜单',
                                        items: rightKeyItems
                                        });
                            }
                            if (target instanceof twaver.vector.LabelAttachment) {
                                console.log('clicked LabelAttachment');
                            }
                        }
                    }
                }
            
            });

            var timer = 0, doubleClickInterval = 300;
            this.network.getView().addEventListener("mouseup", function(e) {
                var pageX = e.clientX, pageY = e.clientY;
                var target = self.network.hitTest(e); // 选中画布中的node
                //排除连接线元素
                if(target && target._element._id.indexOf("link") == -1) {
                    // 记录当前的节点id
                    thisVar = target._element._id;
                    if(e.which == 1) {
                        if(self.params.viewType !== "small") {
                            var currentNodeID = self.network.getElementBox().getSelectionModel().getLastData()._id;
                            self.getInstanceDetailInfo(currentNodeID, function(info) {
                                toolTip = demo.Util.renderToolTip(info)
                            })
                        }
                        if( $(".node-detail-info").length == 0) demo.Util.NodeDetailInfo(pageX, pageY, toolTip);
                            else if( currentNodeID ) demo.Util.NodeDetailInfo(pageX, pageY, toolTip);
                            else demo.Util.NodeDetailInfo()
                    } else {
                        demo.Util.NodeDetailInfo();
                    }
                } else {
                    demo.Util.NodeDetailInfo();
                }
            })
            this.network.addInteractionListener(function (e) {
                window.onresize = function (e) { self.network.invalidate(); };
                if (e.kind === 'clickElement') {
                    
                    if (timer) {
                        clearTimeout(timer);
                        timer = 0;
                    }
                    timer = setTimeout(function () {
                    }, doubleClickInterval);
                    // console.log("进来了没")
                    // console.log(self.network.getElementBox().getSelectionModel().getLastData())
                    // var currentNodeID = self.network.getElementBox().getSelectionModel().getLastData()._id;
                    // if(currentNodeID) {
                    //     self.getInstanceDetailInfo(currentNodeID, function(info) {
                    //         self.selectedNode = info;
                    //     })
                    // }else {
                    //     self.selectedNode = {}
                    // }

                    // console.log(this.selectedNode)
                } else if (e.kind === 'doubleClickElement') {
                    if (timer) {
                        clearTimeout(timer);
                        timer = 0;
                    }
                    demo.Util.NodeDetailInfo()
                    var target = self.network.hitTest(e);
                    if('edit' == self.params.viewType && target instanceof twaver.vector.LabelAttachment){
                        var nodeName = e.element.getName();
                        var input = document.createElement('div');
                        var labelFont = e.element.getStyle('lable.font');
                        if(labelFont){
                            $(input).css('font', labelFont);
                            $(input).css('color', e.element.getStyle('lable.color'));
                            $(input).css('font-size', parseInt($(input).css('font-size')) * self.network.getZoom()*2 + 'px');
                        }else{
                            e.element.setStyle('lable.font','12px PingFangSC-Medium')
                            $(input).css('font', parseInt($(input).css('font-size')) * self.network.getZoom() + 'px Arial');
                        }
                        
                        $(input).attr('contenteditable',true);
                        $(input).attr('class','eidtableDiv');
                        input.innerHTML = nodeName.replace(/\n/g,'<br>');

                        function addChangeLineSimbol(val){
                            val = val.replace(/<br>/g,'');
                            var len = 0;
                            var lastlen = 0;
                            var tempval = '';
                            var lastiValue = 0;
                            for (var i = 0; i < val.length; i++) {
                                lastlen = len;
                                var length = val.charCodeAt(i);
                                if(length>=0&&length<=128){
                                    len += 1;
                                }else{
                                    len += 2;
                                }
                                if((lastlen % 2 == 0 && len >= 12 && len % 12 == 0) || (lastlen % 2 != 0 && len > 12 && ((len-1) % 12 == 0) || len % 12 == 0)){
                                    tempval += val.substring(lastiValue,i+1) + '\n';
                                    lastiValue = i+1;
                                }
                            }
                            tempval += val.substring(lastiValue,val.length);
                            var re = /<(?!(\/?div|\/?br|\/?p|\/?img))[^>]+>/ig; //要保留其他标签修改这里
                            tempval = tempval.replace(re,'');
                            return tempval;
                        }

                        function enterIn(evt){
                            var evt=evt?evt:(window.event?window.event:null);
                            if (evt.keyCode==13){
                                if(currentElement){
                                    e.element.setName(addChangeLineSimbol($(input).html()));
                                    $(input).remove(); 
                                }
                            }
                        }
                        input.onkeydown = enterIn;
                        document.body.onmousewheel = function(){
                            e.element.setName(addChangeLineSimbol($(input).html()));
                            $(input).remove(); 
                        }
                        document.body.onmousedown = function(ee){
                            if('eidtableDiv' != ee.target.getAttribute('class')){
                                e.element.setName(addChangeLineSimbol($(input).html()));
                                $(input).remove(); 
                            }
                        }
                        var currentElement;
                        currentElement = e.element;
                        var style = input.style;    
                        style.position = 'absolute';
                        style.left = labelClientX + document.body.scrollLeft - document.body.clientLeft + 'px';
                        style.top = labelClientY + document.body.scrollTop - document.body.clientTop  + 'px';
                        style.display='';
                        style.zIndex = 9999;
                        e.element.setName('');
                        document.body.appendChild(input);
                    }
                    if('viewInstance' == self.params.viewType && target instanceof twaver.vector.ElementUI) {
                        
                    }
                }
            });
            this.network.setLinkableFunction(function (node) {
                return !(node instanceof twaver.Group);
            });
            this.intDialogs();
            this.viewModeBtns.push(demo.Util.addButton(this.toolbar, 'Refresh', 'refresh', function () { self.refreshTopo(self); }));
        }

        this.isInit = true;
        // this.initData();
        if (this.params.viewType == 'edit'||this.params.viewType == 'new') { this.bindEditModeToUI(); } else { this.bindViewModeToUI(); };
        if (this.params.viewType == 'viewInstance') { 
            this.bindLayoutInstance()
        };
    },

    getInstanceDetailInfo(module_InstanceID, callback){
        // var toolTip
        if(module_InstanceID && module_InstanceID.indexOf("_") > 0) {
            var moduleID = module_InstanceID.split("_")[0];
            var instanceID = module_InstanceID.split("_")[1];
            $.ajax({
                url: config.webServer + "instance/queryInstance.do?moduleID=" + moduleID + "&instanceID=" + instanceID,
                type: "get",
                async: false,
                xhrFields:{withCredentials:true},
                success: function(info) {
                    var toolTipObject = info.data.resultSet[0];
                    callback && callback(toolTipObject)
                },
                dataType: "json",
            })
        }
    },

    getInstancePropertyList() {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              

    },

    createDraggableNetwork: function (box,networkType) {                                                                                     
        var self = this;    
        var network;
        'vector' == networkType ? network = new twaver.vector.Network(box) : network = new twaver.canvas.Network(box);   
        network.getView().addEventListener('dragover', function (e) {
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false;
            }
            e.dataTransfer.dropEffect = 'copy';
            return false;                                                                                                                                                   
        }, false);
        network.getView().addEventListener('drop', function (e) {
            if (e.stopPropagation) {
                e.stopPropagation();
            }
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false;
            }
            $(".selectedImg").parent().parent().parent().css("background-color","") ;
            $(".selectedImg").attr("class","");
            var text = e.dataTransfer.getData('Text');
            var imageText = e.dataTransfer.getData('Image');
            var shapeText = e.dataTransfer.getData('Shape');
            if (!text) {
                return false;
            }
            if (text && text.indexOf('className:') == 0) {
                var className = text.substr(10, text.length)
                if (className === "twaver.Node") {
                    if (imageText && imageText.indexOf('image:') == 0) {
                        demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e), imageText.substr(6, imageText.length), null, e.dataTransfer);
                    } else if (shapeText && shapeText.indexOf('shape:') == 0) {
                        demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e), null, shapeText.substr(6, shapeText.length));
                    } else {
                        demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e),null,null,e.dataTransfer);
                    }
                } else {
                    demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e),null,null,e.dataTransfer);
                }
                var currentID = e.dataTransfer.getData('id');
                if(currentID && currentID.indexOf('normalImgID_')==0){
                    return false;
                }else{
                    self.getAddInstanceRalations(e.dataTransfer.getData('id'));
                }
            }
            if (text && text.indexOf('<twaver') == 0) {
                network.getElementBox().clear();
                new twaver.XmlSerializer(network.getElementBox()).deserialize(text);
            }
            return false;
        }, false);

        network.getView().setAttribute('draggable', 'true');
        network.getView().addEventListener('dragstart', function (e) {
            e.dataTransfer.effectAllowed = 'copy';
            e.dataTransfer.setData('Text', new twaver.XmlSerializer(network.getElementBox()).serialize());
        }, false);
        return network;
    },

    moveElementsToCenter: function(){
        var self = this;
       
        var datas = JSON.parse(new twaver.JsonSerializer(self.box).serialize()); //
        console.log(datas.datas.map(v => v.p.location))
        var min_x=max_x=parseFloat(datas.datas[0].p.location.x),min_y=max_y=parseFloat(datas.datas[0].p.location.y);
        var ArrayX = datas.datas.filter(v => v.p.location !== undefined).map(v => v.p.location.x);
        var ArrayY = datas.datas.filter(v => v.p.location !== undefined).map(v => v.p.location.y);
        var max_x = Math.max.apply(null, ArrayX);
        var min_x = Math.min.apply(null, ArrayX);
        var max_y = Math.max.apply(null, ArrayY);
        var min_y = Math.min.apply(null, ArrayY);
        var canvasSize = self.network.getViewRect ();
        var zoomSize_x = parseFloat(canvasSize.width)/(max_x-min_x);
        var zoomSize_y = parseFloat(canvasSize.height)/(max_y-min_y);
        var zoomSize = zoomSize_y<zoomSize_x?zoomSize_y:zoomSize_x;
        var distance_x = parseFloat(canvasSize.width)/2-(max_x+min_x)/2;
        var distance_y = parseFloat(canvasSize.height)/2-(max_y+min_y)/2;
        // console.log(datas.datas, distance_x, distance_y)
        for(var i=0;i<datas.datas.length;i++){
            if(datas.datas[i].class=='twaver.Node'){
                if(self.params.viewType == "viewInstance") {
                    datas.datas[i].p.location.x = (parseFloat(datas.datas[i].p.location.x)+distance_x);
                    datas.datas[i].p.location.y = (parseFloat(datas.datas[i].p.location.y)+distance_y);
                }else {
                    var offsetX = min_x;
                    var offsetY = min_y;
                    if(self.params.viewType == "small") {
                        
                        // zoomSize_x = zoomSize_x * 100;
                        // zoomSize_y = zoomSize_y * 100;
                        datas.datas[i].p.location.x = (parseFloat(datas.datas[i].p.location.x)+distance_x)*zoomSize*6 + 200;
                        datas.datas[i].p.location.y = (parseFloat(datas.datas[i].p.location.y)+distance_y)*zoomSize*6 + 200;
                    }else {
                        // offset = 0;
                        datas.datas[i].p.location.x = (parseFloat(datas.datas[i].p.location.x)+distance_x)*zoomSize*0.9;
                        datas.datas[i].p.location.y = (parseFloat(datas.datas[i].p.location.y)+distance_y)*zoomSize*0.9; 
                    }

                     
                }
            }
        }
        new twaver.JsonSerializer(self.box).deserialize(JSON.stringify(datas)); 
        if(self.params.viewType !== "viewInstance") self.network.zoomOverview(true);
        window.onresize = function(e) {self.network.invalidate()} ;
        // console.log(datas.datas.map(v => v.p.location))
        return JSON.stringify(datas);
    },

    viewInstanceLayout: function(num, info, topologyJson, curInstanceID){
        
        num = num || 1;
        info = info || {level: 2};
        topologyJson = topologyJson || {};
        var self = this;
        var datas = JSON.parse(new twaver.JsonSerializer(self.box).serialize());
        var height = 439;
        var width = 1043;
        var flag = {numTwo: 0, numNext: 0, sign: true, num:[]}
        // console.log(curInstanceID)  //当前节点的id
        var curInstanceLocation = datas.datas.filter((v) => {
            return v.id == curInstanceID;
        })
        var a = 0, isChange = 0;
        var u = 1
        for(var i = 0; i < info.length; i++) {
            flag.num.push(info[i].level)
        }
        num = Math.max.apply(null, flag.num)
        for(var i=0;i<datas.datas.length;i++){
            
            flag.sign = true;
            if(datas.datas[i].class=='twaver.Node'){
                if(datas.datas[i].id == this.params.topoGraphSelected[0].id) {
                    console.log(this.params.topoGraphSelected)
                    
                    datas.datas[i].p.location.x = width / 2 - 36;
                    datas.datas[i].p.location.y = height / 2 - 36;
                } else {
                    for(var j=1;j<this.params.topoGraphSelected.length;j++) {
                        if(this.params.topoGraphSelected[j].derection) {
                            u = this.params.topoGraphSelected[j].derection == "up" ? -1 : 1;
                            console.log(u)
                        }
                        if(datas.datas[i].id == this.params.topoGraphSelected[j].id) {
                            flag.numTwo++
                            datas.datas[i].p.location.x = width / 2 - 136 * u ;
                            let count = this.params.topoGraphSelected.filter(function(v, i) {
                                return v.element !== "link"
                            })
                            flag.sign = false;
                            datas.datas[i].p.location.y = height / count.length * flag.numTwo - 36;
                        }
                    }
                    
                    if(flag.sign){
                        // console.log(curInstanceLocation[0].p.location)
                        var curX = curInstanceLocation[0].p.location.x;
                        var curY = curInstanceLocation[0].p.location.y;
                        flag.numNext++;
                        var  initTopo = self.params.topoGraphSelected.filter((v, i) => {
                            return v.element == "node"
                        })
                        var levelNumOne = [];
                        for(var j = 0; j < num; j++ ) {
                            var arr = info.filter((v) => {
                                return v.level == j + 1 && v.element == "node";
                            })
                            levelNumOne.push(arr)
                        }
                        for(var j = 0; j < levelNumOne.length; j++) {
                            for(var k = 0; k < levelNumOne[j].length; k++) {
                                if(datas.datas[i].id == levelNumOne[j][k].id) {
                                    if(j !== isChange) {
                                        isChange = j + 1;
                                    }
                                    if(num == 1 || levelNumOne[j][k].level == 1) {
                                        a++;
                                        datas.datas[i].p.location.x = curX + 150 * (j + a + 1)
                                    }
                                    datas.datas[i].p.location.x = curX + 150 * ( j + 1);
                                    datas.datas[i].p.location.y = curY - 40 * (levelNumOne[j].length + 1) + 80 * (k + 1);
                                }
                            }
                        }
                    }
                }
            }
        }
        self.box.clear();
        new twaver.JsonSerializer(self.box).deserialize(JSON.stringify(datas));
        // self.moveElementsToCenter();
    },

    bindViewModeToUI: function () {
        var self = this;
        if('instance' == this.params.moduleOrInstance && this.isJSON(this.params.topoGraphSelected)){
             new twaver.JsonSerializer(this.box).deserialize(JSON.stringify(JSON.parse(this.params.topoGraphSelected)));
        }else{ 
            var imagePathString = "", imagePath = "", nodeNumber = 0;
            if(this.params.viewType == "viewInstance"){
                self.formateData(this.params.topoGraphSelected, self, "")
            }else {
                for(var i=0;i<this.params.topoGraphSelected.length;i++){
                    if(this.params.topoGraphSelected[i].element=='node'){
                        nodeNumber++;
                        imagePath = this.params.topoGraphSelected[i].image;
                        if(imagePathString.indexOf(imagePath)<0){
                            demo.Util.registerImage(config.webServer.substring(0,config.webServer.length-1)+imagePath, true,this.network);
                        }
                        imagePathString += imagePath;
                        imagePath = "";
                    }
                    this.createTWaverElement(this.params.topoGraphSelected[i], self);
                }
                self.autoLayouter.setRepulsion(1.6)
            }

            if (JSON.stringify(this.params.moduleOrInstance).indexOf('viewInstance') >= 0){                 
                
                self.viewInstanceLayout();
                self.box.forEach(function(element) {
                    if (element instanceof  twaver.Link) {
                        element.setStyle('link.type','parallel');
                    }
                })
                
                // })
            }else{
                if(nodeNumber<=3){
                    this.autoLayouter.doLayout('hierarchic', function () {})
                    setTimeout(function () {
                        var height = document.getElementById(self.params.divId).offsetHeight;
                        var width = document.getElementById(self.params.divId).offsetWidth;
                        self.network.setZoom(1.4);
                        self.network.adjustBounds ({x:width*0.3,y:0,width:width,height:height});
                    }, 100)
                }else{
                    this.autoLayouter.doLayout('round', function () {})
                    setTimeout(function () {
                        var height = document.getElementById(self.params.divId).offsetHeight;
                        var width = document.getElementById(self.params.divId).offsetWidth;
                        if(nodeNumber<=6){
                            self.network.setZoom(1.2);
                        }else if(nodeNumber<=10){
                            self.network.setZoom(1);
                        }else{
                            self.network.setZoom(10/nodeNumber);
                        }
                        self.network.adjustBounds ({x:width*0.3,y:0,width:width,height:height});
                    }, 100)
                }
                self.network.setMovableFunction(function(element){
                    element.getClassName()=='twaver.Node';
                })
            }
        }
        if("small"==this.params.viewType){
            setTimeout(function () {
                var networkSize = self.network.getCanvasSize ();
                if( document.getElementById(self.params.divId) ) {
                    var height = document.getElementById(self.params.divId).offsetHeight;
                    var width = document.getElementById(self.params.divId).offsetWidth;
                }
                self.network.setZoom(width/networkSize.width<height/networkSize.height?height/networkSize.height:width/networkSize.width);
                self.network.adjustBounds ({x:width*0.14,y:height*0.14,width:width*0.71,height:height*0.71}); 
                self.moveElementsToCenter()
            }, 100); 
            self.network.setMovableFunction(function(element){
                element.getClassName()=='twaver.Node';
            })    
        }else if("viewModule" != this.params.viewType){
            this.network.setZoomDivVisible(false);
            setTimeout(function () {
                self.network.setZoom(1);
            }, 100);
        }
        var mainPane = new BorderPane(this.network, null);
        document.getElementById(this.params.divId).style.overflow = "hidden";
        this.network.getView().style.overflow = "hidden";
        this.network.getView().style.height = "100%";
        this.network.getView().style.backgroundColor = "white";
        demo.Util.appendChild(mainPane.getView(), document.getElementById(this.params.divId), 0, 0, 0, 0);
        window.onresize = function (e) { mainPane.invalidate(); };
        this.viewModeBtns.forEach(function (e) { e.removeAttribute('hidden', ''); });
        this.editModeBtns.forEach(function (e) { e.setAttribute('hidden', '') });
    },

    bindLayoutInstance: function() {
        var self = this;
        self.initLayoutInstance();
    },
    
    bindEditModeToUI: function () {
        var self =this;
        //保存按钮绑定编辑后的拓扑图
        this.network.setZoomDivVisible(false);
        document.getElementById("saveTopology").addEventListener('click',function(){
            self.saveTopology();
            
        });
        if (this.params.viewType == 'edit'){
            if(this.isJSON(this.params.topoGraphSelected)){
                new twaver.JsonSerializer(this.box).deserialize(JSON.stringify(JSON.parse(this.params.topoGraphSelected)));  
            }
        }
        // this.network.setZoom(0.4);   
        this.network.setZoomVisibilityThresholds({ 
            label : 0.6, 
        });
        var leftPane = document.createElement("div");
        leftPane.style.overflow="auto";
        leftPane.setAttribute("id","leftPane");
        setTimeout(function(){self.initTree('',0);},100);       
        this.initEditModeToolbar();
        var rightPane = new BorderPane(this.network, this.toolbar);
        var mainPane = new SplitPane(leftPane, rightPane, 'horizontal', 0.21);
        mainPane.getView().style.backgroundColor = "white";
        mainPane.setDividerBackground("#F6F6F6");
        demo.Util.appendChild(mainPane.getView(), document.getElementById(this.params.divId), 0, 0, 0, 0);
        window.onresize = function (e) { mainPane.invalidate(); };
        demo.Util.initPropertySheet(this.sheet);
        this.viewModeBtns.forEach(function (e) { e.setAttribute('hidden', ''); });
        this.editModeBtns.forEach(function (e) { e.removeAttribute('hidden', '') });
    },

    //获取模型组列表/根据关键字搜索
    searchModel:function(instanceKeyword) {
        var tabs = null;
        (instanceKeyword == '' || instanceKeyword == undefined) ? this.instanceKeyword = '' : this.instanceKeyword = instanceKeyword;
        $.ajax({
                type: 'POST',
                xhrFields:{withCredentials:true},
                url: config.webServer+'module/getModuleLsit.do',
                data: {"keyword":instanceKeyword},
                async:false,
                success: function (data) {
                   if (data["code"] == "000000") {
                        tabs = data["data"];
                        instanceKeyword = ''
                    } else {
                        alertMsg(data.message);
                    }
                },
                dataType: 'json'
            });
        return tabs;
    },

    //保存拓扑图
    saveTopology: function (){
        
        var that = this;
        // var json = this.moveElementsToCenter();
        var json = new twaver.JsonSerializer(that.box).serialize();
        var consumeGraphID = that.params.divId;
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url: config.webServer+'consumeGraph/modifyConsumeGraph.do',
            data: {"consumeGraphID":consumeGraphID,"topologyJson":json},
            success: function (e) {
                if (e.code == '000000') {
                    swal('保存成功！', '请继续操作！', 'success');
                }
                else swal('保存失败！', '请继续操作！', 'error');
            },
            dataType: 'json'
        });
    },  

    registerImages: function () {
        if(this.isJSON(this.params.topoGraphSelected)){
            var elementDatas = JSON.parse(this.params.topoGraphSelected).datas;
            var imageNameString = "",imageName = "";
            for(var i=0;i<elementDatas.length;i++){
                var elementData = elementDatas[i];
                if(elementData.class=='twaver.Node'){
                    imageName = elementData.p.image;
                    if(imageNameString.indexOf(imageName)<0){
                        demo.Util.registerImage(config.webServer+"icons/"+imageName+".png", true, this.network);
                    }
                    imageNameString += elementData.p.image;
                    imageName = "";
                }
            }
        }
    },

    isJSON: function (str) {
        if (typeof str == 'string') {
            try {
                if(str.indexOf('{')>-1){
                    var obj=JSON.parse(str);
                    return true;
                }else{
                    return false;
                }

            } catch(e) {
                return false;
            }
        }
        return false;
    },

    //拖拽实例后释放鼠标触发访问该节点，获取新增实例与已存在实例间关系以及所有新增实例之间关系，用于拓扑图连线绘制。
    getAddInstanceRalations: function(addInstanceIDs){
        var self = this;
        var topologyJson = new twaver.JsonSerializer(this.box).serialize();
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url:config.webServer+'consumeGraph/getAddInstanceRalations.do',
            data:{"addInstanceIDs":addInstanceIDs,"topologyJson":topologyJson},
            success:function(data){
                for(var i=0;i<JSON.parse(data.data).length;i++){
                    self.createTWaverElement(JSON.parse(data.data)[i], self);
                }
                
            },
            dataType:'json'
        }) 
    },

    //刷新当前拓扑图，清除其中已被删除的实例及关系，同时更新实例名称有修改的实例名称，返回修改后的JSON.
    refreshTopology: function(){
        var self = this;
        var topologyJson = new twaver.JsonSerializer(this.box).serialize();
        this.box.clear();
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url:config.webServer+'consumeGraph/refreshTopology.do',
            data:{"topologyJson":topologyJson},
            success:function(data){
                new twaver.JsonSerializer(self.box).deserialize(data.data);  
            },
            dataType:'json'
        }) 
    },

    formateData(data, self, topologyJson) {
        // console.log(topologyJson)
        var returnJson = data;
        // console.log(returnJson)
        var addingElements = new twaver.List();
        var imageString = JSON.stringify(topologyJson) || "";
        // console.log(imageString)
        for(var i=0;i<returnJson.length;i++){
            if(returnJson[i].element!='link'){
                var str = '\\"id\\":\\"'  +  returnJson[i].id.toString() + '\\",\\"class\\":\\"twaver.Node\\"'; 
                if(returnJson[i].image&&imageString.indexOf(returnJson[i].image)<0){
                    if(returnJson[i].image.indexOf("/icons/") < 0) {
                        demo.Util.registerImage(config.webServer+"icons/"+returnJson[i].image+".png", true, self.network);
                    }else {
                        demo.Util.registerImage(config.webServer+returnJson[i].image, true, self.network);
                    }
                }
                if(imageString.indexOf(str) > -1) {
                    return 
                }else {
                    var element = self.createTWaverElement(returnJson[i], self);
                    imageString += returnJson[i].image;
                    addingElements.add(element);
                }
            }
        }
        for(var i=0;i<returnJson.length;i++){
            if(returnJson[i].element=='link'){
                self.createTWaverElement(returnJson[i], self);
            }
        }
        var autoLayouterTemp = new twaver.layout.AutoLayouter(self.box); 
        autoLayouterTemp.getElements = function(){return addingElements;}
        if(self.params.viewType !== "viewInstance") {
            autoLayouterTemp.doLayout("round", function () {
                self.network.zoomOverview(true);
            });
        }
       
        
    },

    //获取所选实例对应层级对应方向的实例及其关系，num和derection同时为all时表示搜索全部，derection可取值up/down/all。注意：获取的关联实例及其关系需要过滤原始topologyJSON中已存在的实例和关系
    getCurInstanceRelation: function(curInstanceID,num,derection){
        var self = this;
        var topologyJson = new twaver.JsonSerializer(this.box).serialize();
        // console.log(topologyJson)
        var moduleID = parseInt(curInstanceID.split("_")[0]);
        var instanceID = parseInt(curInstanceID.split("_")[1]);
        
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url:config.webServer+'consumeGraph/getCurInstanceRelation.do',
            data:{"moduleID":moduleID,"instanceID":instanceID,"num":num,"derection":derection,"topologyJson":topologyJson},
            beforeSend: function( xhr ) {
                console.log($("#moduleRelationshipDiv .loading-img"))
                if($("#moduleRelationshipDiv .loading-img").length !== 0) {
                    $("#moduleRelationshipDiv .loading-img").show()
                }else {
                    if( $("#moduleRelationshipDiv").length !==0 ) {
                        demo.Util.createLoadingImg("#moduleRelationshipDiv", self, "block");
                    }else {
                        var consumeDiv = $("#leftPane").next();
                        demo.Util.createLoadingImg(consumeDiv, self, "block");
                    }
                    
                }
                
            },
            success:function(data){
                if(data.code=="000000"){
                    var autoLayouterTemp = self.formateData(data.data, self, topologyJson);
                    if(self.params.viewType == "viewInstance") {
                            var datas = JSON.parse(new twaver.JsonSerializer(self.box).serialize());
                            self.viewInstanceLayout(num, data.data, topologyJson, curInstanceID)
                    }
                    self.moveElementsToCenter()
                }else{
                    alertMsg(data.message);
                }
                   
            },
            complete: function( xhr ) {
                if($(".loading-img").length !== 0) {
                    if( $("#moduleRelationshipDiv").length !==0 ) {
                        $("#moduleRelationshipDiv .loading-img").hide()
                    }else {
                        var consumeDiv = $("#leftPane").next();
                        consumeDiv.find(".loading-img").hide()
                    }
                }else {
                    if( $("#moduleRelationshipDiv").length !==0 ) {
                        demo.Util.createLoadingImg("#moduleRelationshipDiv", self, "none");
                    }else {
                        var consumeDiv = $("#leftPane").next()[0];
                        consumeDiv.find(".loading-img").hide()
                    }
                }
            },
            dataType:'json'
        }) 
        // this.doLayout();
    },
                   
    createTWaverElement: function (item, self) {
        var box = self.box;
        var element;
        if (item.element == 'link') {
            var from = box.getDataById(item.from);
            var to = box.getDataById(item.to);
            var link = new twaver.Link((item.id+'').indexOf('link')<0?('link'+item.id):item.id,from, to);
            var linkStyle = JSON.parse(item.style);
            if (item.bundleId) link.setStyle('link.bundle.id', item.bundleId);
            link.setStyle('shadow.blur', 10);
            link.setStyle('shadow.xoffset', 6);
            link.setStyle('shadow.yoffset', 6);
            link.setStyle('label.fill', true);
            link.setStyle('label.fill.color', 'white');
            link.setStyle('label.color', 'black');
            link.setStyle('link.width', linkStyle["link.width"]);
            link.setStyle('outer.width', 0);
            link.setStyle('arrow.to.color', linkStyle["arrow.to.color"]);
            link.setStyle('arrow.from.width', linkStyle["arrow.from.width"]);
            link.setStyle('arrow.from.height', linkStyle["arrow.from.height"]);
            link.setStyle('arrow.from.color', linkStyle["arrow.from.color"]);
            link.setStyle('arrow.to.width', linkStyle["arrow.to.width"]);
            link.setStyle('arrow.to.height', linkStyle["arrow.to.height"]);
            link.setStyle('curve_type', 'bundle');
            link.setStyle('link.bundle.expanded', false);
            link.setStyle('link.bundle.gap', 10);
            link.setStyle('link.color', linkStyle["link.color"]);
            // link.setToolTip(item.limitCoditionName);
            link.setStyle('link.type',linkStyle["link.type"]);
            link.setStyle('link.pattern', linkStyle["link.pattern"]);
            // link.setStyle('link.flow', true);
            // link.setStyle('link.color', 'twaver.Util.randomColor()');
            // link.setStyle('link.flow.color', 'white');
            link.setClient('network',self.network);
            
            // link.playAnimate(3000,0);
            if (item.arrow) {
                if (item.arrow == "10" || item.arrow == "11") link.setStyle('arrow.from', true);
                if (item.arrow == "01" || item.arrow == "11") link.setStyle('arrow.to', true);
            }
            element = link;
        }

        if (item.element == 'node') {
            var node = new twaver.Node(item.id);
            if (item.icon) {
                node.setImage(item.icon);
                //node.setStyle('icons.names', [item.icon]);
                //node.setStyle('icons.position', 'bottomright.topleft');
            }
            if (item.state) {
                node.setStyle("image.state", item.state);
            }
            node.setStyle('shadow.blur', 10);
            node.setStyle('shadow.xoffset', 5);
            node.setStyle('shadow.yoffset', 5);
            node.setStyle('label.fill', true);
            node.setStyle('label.fill.color', 'white');
            node.setStyle('label.yoffset', 15);
            element = node;
        }

        if (item.element == 'group') {
            var group = new twaver.Group(item.id);
            group.s('group.fill.color', 'white');
            group.s('group.outline.width', 1);
            group.s('group.outline.color', '#226DDD');
            group.s('group.shape', 'roundrect');
            group.s('select.style', 'none');
            group.s('vector.outline.pattern', [1, 0]);
            group.s('whole.alpha', 0.5);
            group.s('group.padding', -10);
            group.s('label.position', 'topright.topleft');

            group.setExpanded(false);
            if (item.parent&&item.parent.split("_").length==3) {
                var group_parent = box.getDataById(item.parent);
                group.setParent(group_parent);
            }
            element = group;
        }

        if (item.element == 'subnetwork') {
            var subnetwork = new twaver.SubNetwork(item.id);
            if (item.parent&&item.parent.split("_").length==3) {
                var group = box.getDataById(item.parent);
                subnetwork.setParent(group);
            }
            element = subnetwork;
        }

        if (element) {
            //set client properties
            if (item.idInDB) element.setClient('id', item.idInDB);
            if (item.id) element.setClient('type_id', item.id);
            if (item.parent) {
                var group = box.getDataById(item.parent);
                element.setParent(group);
            }
            if (item.image) {
                element.setImage(demo.Util.getImageName(item.image));
            }
            element.setStyle('lable.font', '12px Arial');
            element.setStyle('lable.color', 'black');
            element.setName(item.name ? item.name : " ");
            box.add(element);
        }
        if(item.element!='link'){
            return element;
        }
    },
    doLayout: function () {
        var self = this;
        console.log(self)
        self.autoLayouter.setRepulsion(2)
        this.autoLayouter.doLayout(this.autoLayouterType, function () {
            self.network.zoomOverview(true);
            if(self.params.viewType == "viewInstance") {
                // self.network.setZoom(0.7); 
            }        
        });
    },
    
    initEditModeToolbar: function () {
        var self = this;
        this.toolbar.style.backgroundColor = '#F2F2F2';
        this.toolbar.style.height = '44px';
        this.toolbar.style.padding = '10px';
        this.toolbar.style.boxShadow = '0 2px 2px 0 rgba(0,0,0,0.10)';
        //Zoom Overview
        demo.Util.addButton(this.toolbar, 'Zoom Overview', 'zoomOverview', function () { self.network.zoomOverview(); });
        //Full screen
        if (demo.Util.isFullScreenSupported()) {
            demo.Util.addButton(this.toolbar, 'Full screen', 'fullScreen', function () {
                window.onresize = function(e) { self.network.invalidate(); }
                demo.Util.toggleFullscreen();
            });
        }
        //Do align
        demo.Util.addToogleButton(this.toolbar, 'doAlign', 'doAlign', self);
        //Auto layout
        demo.Util.addToogleButton(this.toolbar, 'autoLayout', 'autoLayout', self);

        
        //Undo/Redo
        var undoManager = this.box.getUndoManager();
        undoManager.setEnabled(true);
        var btnUndo = demo.Util.addButton(this.toolbar, 'Undo', 'undo', function () {
            undoManager.undo();
        });
        btnUndo.disabled = true;
        this.editModeBtns.push(btnUndo);
        var btnRedo = demo.Util.addButton(this.toolbar, 'Redo', 'redo', function () {
            undoManager.redo();
        });
        btnRedo.disabled = true;
        undoManager.on(function (e) {
            btnUndo.disabled = !undoManager.canUndo();
            btnRedo.disabled = !undoManager.canRedo();
        });
        this.editModeBtns.push(btnRedo);
        //Refresh
        this.editModeBtns.push(demo.Util.addButton(this.toolbar, '更新拓扑图', 'refreshTopology', function () { self.refreshTopology(); }));
        //Change Font Type
        demo.Util.addToogleButton(this.toolbar, 'changeFontType', 'changeFontType', self);
        //Change Font Size
        demo.Util.addToogleButton(this.toolbar, 'changeFontSize', 'changeFontSize', self);
        //Change Font Color
        demo.Util.addToogleButton(this.toolbar, 'changeFontColor', 'changeFontColor', self);
        //Change Font Property
        // demo.Util.addToogleButton(this.toolbar, 'changeFontProperty', 'changeFontProperty', self);

        //addLinkButton
        self.addLinkButton(this.toolbar,'parallel');
        //Change Link Type
        demo.Util.addToogleButton(this.toolbar, 'changeLinkType', 'changeLinkType', self);
        //Change FontOrLink Color
        demo.Util.addToogleButton(this.toolbar, 'changeLinkColor', 'changeLinkColor', self);       
        //Change Link Pattern
        demo.Util.addToogleButton(this.toolbar, 'changeLinkPattern', 'changeLinkPattern', self);

        setTimeout(() => { demo.Util.addDbButton(this.toolbar, self) }, 0)

        console.log(demo.Util.createLoadingImg("#moduleRelationshipDiv", self, "block"))

        console.log(this.toolbar)

        this.editModeBtns.push(demo.Util.addButton(this.toolbar, 'Create Group', 'group_icon', function () { self.createGroup(); }));
    },
    
    initLayoutInstance: function() {
        if(!document.getElementById("layoutInstance")) {
            var self = this;
            var layoutInstance = document.createElement("div");
            layoutInstance.style.height = "28px";
            layoutInstance.id = "layoutInstance";
            layoutInstance.style.paddingLeft = "25px"
            var imgName = [
                {name: "roundautoLayout", title: "环形布局", type: "round"}, 
                {name: "hierarchicautoLayout", title: "层级布局", type: "hierarchic"}, 
                {name: "symmetryautoLayout", title: "有机布局", type: "symmetry"}];
            var imgTag = ""
            for(var i = 0; i < imgName.length; i++) {
                imgTag += "<img style='margin-right: 20px' class=" + imgName[i].name + " src='../../src/assets/img/toolbar/" + imgName[i].name + ".png' style='cursor:pointer;'  title='" + imgName[i].title + "'>"
            }
            $(layoutInstance).html(imgTag);
            $("#moduleRelationshipDiv").before(layoutInstance)
            imgName.forEach(function(v) {
                $("." + v.name).on("click", function() {
                    self.autoLayouterType = v.type;
                    self.doLayout();
                    self.network.setZoom(0.4);
                })
            })
        }
    },

    
    
    doAction: function (name,type) {
        switch (name){
            case 'doAlign':
            this.doAlign(type)
            break;
            case 'autoLayout':
            this.autoLayouterType = type;
            this.doLayout();
            break;
            case 'changeFontType':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                var fontType = node.getStyle('label.font');
                node.setStyle('label.font', fontType ? fontType.substring(0,fontType.indexOf('px') + 2) + ' ' + type : '12px ' + type);
            })
            break;
            case 'changeFontSize':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                var fontType = node.getStyle('label.font');
                node.setStyle('label.font', fontType ? type + ' ' + fontType.substring(fontType.indexOf('px') + 2, fontType.length) : type + ' Arial');
            })
            break;
            case 'changeFontColor':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                node.setStyle('label.color', type);
            })
            break;
            case 'changeLinkType':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                node.setStyle('link.type', type);
            })
            break;
            case 'changeLinkColor':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                node.setStyle('link.color', type);
                node.setStyle('arrow.from.color', type);
                node.setStyle('arrow.to.color', type);
            })
            break;
            case 'changeLinkPattern':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                var patternType = null;
                switch (type){
                    case 'solid':
                    patternType = [10,0];
                    break;
                    case 'dash1':
                    patternType = [2,2];
                    break;
                    case 'dash2':
                    patternType = [4,4];
                    break;
                    case 'dash3':
                    patternType = [6,6];
                    break;
                    case 'dash4':
                    patternType = [8,8];
                    break;
                    case 'dash5':
                    patternType = [10,10];
                    break;
                    default:
                    break;
                }
                node.setStyle('link.pattern', patternType);
            })
            break;
            default:
            break;
        }
    },
    doAlign: function (type) {
        var nodes = this.network.getSelectionModel().getSelection().toArray();
        demo.Util.align(nodes, type);
    },
    doEvenSpace: function (isHorizontal) {
        var nodes = this.network.getSelectionModel().getSelection().toArray();
        demo.Util.evenSpace(nodes, isHorizontal);
    },
    addLinkButton: function (div, src) {
        var buttonDiv = document.createElement('div');
        $(buttonDiv).css('width', '30px');
        $(buttonDiv).css('height', '30px');
        $(buttonDiv).css('float', 'left');
        $(buttonDiv).css('margin', '0');
        $(buttonDiv).css('padding', '0'); 
        var button = document.createElement('input');
        var imageName = demo.Util.getImageName(src);
        button.setAttribute('width', '25px');
        button.setAttribute('height', '25px');
        button.setAttribute('type', src ? 'image' : 'button');
        button.setAttribute('title', imageName);
        button.style.verticalAlign = 'top';
        if (src) {
            button.style.padding = '4px 4px 4px 4px';
            if (src.indexOf('/') < 0) {
                src = '../../../../../src/assets/img/toolbar/' + src + '.png';
            }
            button.setAttribute('src', src);
        } else {
            button.value = imageName;
        }

        var self = this;
        button.addEventListener('click', function (e) {
            self.network.setCreateLinkInteractions(function (fromNode, toNode) {
                var link = new Link();
                link.setStyle('link.type', imageName);
                link.setFromNode(fromNode);
                link.setToNode(toNode);
                link.setStyle('label.fill', true);
                link.setStyle('label.fill.color', 'white');
                link.setStyle('label.color', 'black');
                link.setName('自定义');
                link.setStyle('shadow.blur', 10);
                link.setStyle('shadow.xoffset', 5);
                link.setStyle('shadow.yoffset', 5);
                link.setStyle('link.width', 1);
                link.setStyle('link.color', 'black');
                link.setStyle('outer.width', 0);
                link.setStyle('arrow.from.color', 'black');
                link.setStyle('arrow.to.color', 'black');
                link.setStyle('curve_type', 'bundle');
                link.setStyle('arrow.to', true);
                link.setStyle('link.type','parallel');
                link.setStyle('link.looped.gap',20);
                return link;
            });
        }, false);
        buttonDiv.appendChild(button);
        div.appendChild(buttonDiv);
        return button;
    },
    createGroup: function () {
        var self = this;
        if (this.box.getSelectionModel().size() == 0) {
            alertMsg("No Selection");
        } else {
            var isAddGroup = true;
            this.box.getSelectionModel().getSelection().forEach(function (element) {
                 if (element instanceof twaver.Group) {
                     isAddGroup = false;
                     var tempList = [], tempLinks = [];
                     element._childList.forEach(function(e) {
                         if(e._links) {
                            e._links._as.forEach(function(link) {
                                var obj = {id: link._id, name: link._name, element: 'link', arrow: 10, from: link._toNode._id, to: link._fromNode._id};
                                if(JSON.stringify(tempLinks).indexOf(JSON.stringify(obj)) == -1){
                                    tempLinks.push(obj);
                                }
                            })
                         } 
                         tempList.push(e);
                     })
                     self.box.remove(element);
                     tempList.forEach(function(e){
                         self.box.add(e)
                     })
                     tempLinks.forEach(function(e){
                         self.createTWaverElement(e, self);
                     })
                }
             });
             if(isAddGroup) {
                 var parent = this.box.getSelectionModel().getFirstData().getParent();
                 var group = new twaver.Group();
                 group.s('group.fill.color', '#fff');
                 group.s('group.outline.width', 1);
                 group.s('group.outline.color', 'black');
                 group.s('group.shape', 'roundrect');
                 group.s('select.style', 'none');
                 group.s('vector.outline.pattern', [1, 0]);
                 group.s('whole.alpha', 0.8);
                 group.s('group.padding', 20);
                 group.s('label.position', 'topright.topleft');
                 group.setExpanded(true);
                 group.setName('自定义实例组')
                 demo.Util.registerImage('../../../../../src/assets/img/biz/server.png', true);
                 group.setImage('server');
                 this.box.add(group);
                 this.box.getSelectionModel().getSelection().forEach(function (element) {
                     if (element instanceof twaver.Node) {
                         group.addChild(element);
                     }
                 });
             }
        }
    },
    //action methods
    refreshTopo: function (self) {
        if (self.params.systemId <= 0) { alertMsg('未传入系统Id!'); return; };

        var requestParam = {
            recvAddress: self.params.appServer,
            appSystemID: self.params.systemId,
            sceneType: self.params.sceneType
        };
        var endPoint = self.params.webserver + 'dyn/ITopologyService/GetTopologyElementsByAppSystemID';
        $.getJSON(endPoint, requestParam,
            function (json) {
                if (json.code == '000000') {
                    var tempDatas = self.box.getDatas().toArray();
                    self.box.clear();
                    var items = eval(json.data);
                    for (var i = 0; i < items.length; i++) {
                        self.createTWaverElement(items[i], self);
                    }

                    //Reset location of nodes
                    tempDatas.forEach(function (oldItem) {
                        if (oldItem instanceof Node) {
                            var existNode = self.box.getDataById(oldItem.getClient('type_id'));
                            if (existNode) {
                                var location = oldItem.getLocation();
                                existNode.setLocation(location.x, location.y);
                            }
                        }
                    });

                    setTimeout(function () {
                        //self.network.zoomOverview(false);
                        self.bindEditModeToUI();
                    }, 300);
                } else alertMsg(json.message);
            });
    },
    refreshTree: function (instanceKeyword, tabNumber) {
        $(".navMenubox").remove();
        this.initTree(instanceKeyword, tabNumber);
    },
    initTree: function (instanceKeyword, tabNumber) {
        var self = this;
        var moduleList = null;
        var imgList = null;
        var displayModuleList = "block";
        var displayImg = "none";
        if(tabNumber == 0){
            moduleList = this.searchModel(instanceKeyword);
            imgList = this.getImgList();
        }else{
            displayModuleList = "none";
            displayImg = "block";
            moduleList = this.searchModel();
            imgList = this.getImgList(instanceKeyword);
        }
        var imgMenuHtml = '';
        var html = "<div class=\"navMenubox\" style=\"width:100%; \">\n" +
                "<div style=\"margin:0; height:44px; \">\n" +
                "  <div id=\"moduleInstance\" style=\"float:left;width:50%;height:100%; background:#F2F2F2; padding:15px 0 0 0; text-align:center; font-family: PingFangSC-Medium; font-size: 16px; letter-spacing: 0.34px; \">模型实例</div>\n" +
                "  <div id=\"moduleImg\" style=\"float:right;width:50%;height:100%; background:#F2F2F2; padding:15px 0 0 0; text-align:center; font-family: PingFangSC-Medium; font-size: 16px; letter-spacing: 0.34px;\">图标</div>\n" +
                "</div>\n" +
                "<div style=\"margin:20px 0 10px 10px; border: 1px solid rgba(48,59,66,0.6); border-radius:16px !important; width: 250px;height: 32px; padding:0;\">\n" +
                "\t<input placeholder=\"请输入关键字搜索\" class=\"search-enter\" name=\"keyword\" value=\""+instanceKeyword+"\" \n" +
                "\t style=\"width: 180px;height: 22px;border: none; padding:0 0 0 5px; margin:0 0 2px 15px; outline:none; font-family: PingFangSC-Medium; font-size: 14px; color: #007BD4; letter-spacing: 0.34px;\"/> \n" +
                "\t<span> <img class=\"searchModelList\" src=\"../../../../../src/assets/img/ic_search_black_24px.png\" style=\"width: 28px; height: 28px; border: none\" ></span>\n" +
                "</div>\n"+
				"  <div id=\"slimtest1\">\n" +
                "  <div class=\"imgMenu\">\n" +
                "  </div>\n" +
				"    <ul class=\"navMenu\" style=\"display:"+displayModuleList+"\">\n" ;
        var tempHtml = '';
            for(var i=0; i < moduleList.length; i++){
                tempHtml += "<li> <a onclick=\"moduleToggle(this)\" style=\"font-size: 14px\" href=\"javascript:;\" class=\"afinve\"><span>"+moduleList[i].ParentCategoryName+"</span> <span class=\"arrow\"></span> </a>\n" +
                            "        <ul class=\"sub-menu\" style=\"font-size: 14px\">\n" ;
                //以下部分为四层树菜单
                for(var j=0; j < moduleList[i].Children.length; j++){
                    tempHtml +=  "<li><a onclick=\"moduleToggle(this)\" style=\"font-size: 14px\" href=\"javascript:;\" class=\"afinve\"><span class=\"arrow\"></span><span id=\""+moduleList[i].ParentCategoryName+"_"+moduleList[i].Children[j].CategoryID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span>"+moduleList[i].Children[j].CategoryName+"</span></a>" +
                            "        <ul class=\"sub-menu\">\n";
                    for(var k=0; k < moduleList[i].Children[j].Children.length; k++){
                        tempHtml +=  "<li><a href=\"javascript:; \" style=\"font-size:14px;\"  onclick=\"getInstanceListByModule(this,"+moduleList[i].Children[j].Children[k].moduleID+")\"><span class=\"arrow\"></span><span class=\"moduleImgDiv\"  id=\""+moduleList[i].Children[j].CategoryName+"_"+moduleList[i].Children[j].Children[k].moduleID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span>"+moduleList[i].Children[j].Children[k].moduleName+"</span></a></li>\n"
                    }
                    tempHtml += "</ul>\n</li>";
                }
                //以下部分为三层树菜单
                // for(var j=0;j<moduleList[i].Children.length;j++){
                //    tempHtml +=  "<li><a href=\"javascript:;\" onclick=\"getInstanceListByModule(this,"+moduleList[i].Children[j].moduleID+")\"><span class=\"arrow\"></span><span class=\"moduleImgDiv\" id=\""+moduleList[i].CategoryName+"_"+moduleList[i].Children[j].moduleID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span>"+moduleList[i].Children[j].moduleName+"</span></a></li>\n"
                // }
                tempHtml += "</ul>\n</li>";
            }
            html += tempHtml + "  </ul>\n</div>\n</div>";
        $("#leftPane").append(html);
        //为每个模型添加可以拖动的图标
        for(var i=0;i<moduleList.length;i++){
            for(var j=0;j<moduleList[i].Children.length;j++){
                for(var k=0; k < moduleList[i].Children[j].Children.length; k++){
                    demo.Util.addDraggableButton(document.getElementById(moduleList[i].Children[j].CategoryName+"_"+moduleList[i].Children[j].Children[k].moduleID), moduleList[i].Children[j].Children[k].moduleName, moduleList[i].Children[j].Children[k].imagePath, 'demo.Img');	
                }	
            }
        }     

        imgMenuHtml += '<div class=\"imgListDiv\"  style=\"display:'+displayImg+'; width:279px; \">';
        for(var i=0;i<imgList.length;i++){
            imgMenuHtml += '<div onclick=\"imgListtoggle('+i+')\" class=\"imageGroupName\" style=\"margin:11px; width:279px; border: none; outline:none; font-family: PingFangSC-Medium; font-size: 14px; color: rgba(0,0,0,0.50); letter-spacing: 0.34px;\">\n'
                + '          <div class=\"imageGroupArrow\" style=\"float:left; width: 0;height: 0; margin:5px; border-top: 5px solid transparent;border-left: 10px solid rgba(0,0,0,0.5);border-bottom: 5px solid transparent;\"></div>'
                + imgList[i].imageGroupName + '(' + imgList[i].Children.length + ')' 
                + '         </div>\n<div class=\"imgListInGroup\" style=\"width:279px; float:left; display:none; \">';
            var imgListInGroup = imgList[i].Children;
            for(var j=0;j<imgListInGroup.length;j++){
                imgMenuHtml += '<span id=\"'+'normalImgID_'+imgListInGroup[j].imageName+'_'+imgListInGroup[j].imageID+'\" style=\"width:50px; height:50px; margin:0px; padding:0; \"><img style=\"width:30px; height:30px; margin:10px; padding:0; \" src=\"'+imgListInGroup[j].imagePath+'\"/></span>'
            }
            imgMenuHtml += '</div>';
        }
        imgMenuHtml += '</div>';
        $(".imgMenu").append(imgMenuHtml);
        //图片设置为可拖动创建节点的图标
        for(var i=0;i<imgList.length;i++){
            var imgListInGroup = imgList[i].Children;
            for(var j=0;j<imgListInGroup.length;j++){
                demo.Util.addDraggableButton(document.getElementById('normalImgID_'+imgListInGroup[j].imageName+'_'+imgListInGroup[j].imageID), imgListInGroup[j].imageName,imgListInGroup[j].imagePath, 'demo.normalImg');	
            }
        } 
        function searchInput() {
            var tabNumber = 0;
            if("block" == $(".imgListDiv").css("display")){
               tabNumber = 1; 
            }
            var keyword = $(".navMenubox").find('input[name="keyword"]').val();
            self.refreshTree(keyword, tabNumber);
        }

        $(".searchModelList")[0].addEventListener('click',function(){
            searchInput()
        })             

        $(".search-enter").on("keydown", function(e) {
            if(e.keyCode == 13) {
                searchInput()
            }
        })
        this.changeTab(tabNumber);
    },
    changeTab: function (tabNumber) {
        var self = this;
        if(tabNumber == 0){
            $('#moduleInstance').css("border-bottom","2px solid #007BD4");
            $('#moduleInstance').css("color","#007BD4");
            $('#moduleImg').css("color","rgba(0,0,0,0.60)");
        }else{
            $('#moduleImg').css("border-bottom","2px solid #007BD4");
            $('#moduleImg').css("color","#007BD4");
            $('#moduleInstance').css("color","rgba(0,0,0,0.60)");
        }
        
        $('#moduleInstance').on('click',function(){
            self.refreshTree('', tabNumber);
            $(".imgListDiv").css("display","none");
            $(".navMenu").show();
            $('#moduleImg').css("color","rgba(0,0,0,0.60)");
            $('#moduleInstance').css("color","#007BD4");
            $('#moduleImg').css("border-bottom","none");
            $('#moduleInstance').css("border-bottom","2px solid #007BD4");
        })
        $('#moduleImg').on('click',function(){
            self.refreshTree('', tabNumber);
            $(".imgListDiv").css("display","block");
            $(".navMenu").hide();
            $('#moduleInstance').css("color","rgba(0,0,0,0.60)");
            $('#moduleImg').css("color","#007BD4");
            $('#moduleInstance').css("border-bottom","none");
            $('#moduleImg').css("border-bottom","2px solid #007BD4");
        })
    },
    getImgList: function (instanceKeyword) {
        var imgList = null;
        $.ajax({
            type: 'POST',
            async: false,
            xhrFields: {withCredentials:true},
            url: config.webServer+'moduleImage/getModuleImageList.do',
            data: {imageName:instanceKeyword},
            success: function (data) {
                if('000000'==data.code){
                    imgList = data.data;
                }else{
                    alertMsg(data.message);
                }
            },
            dataType: 'json'
        })
        return imgList;
    },
    intDialogs: function () {
        if ($('#setTextPropertyDialog').length < 1) {
            var temp = '<div class="modal fade" id="setTextPropertyDialog" tabindex="-1" role="dialog" aria-hidden="true">                                                                 '
                + '    <div class="modal-dialog" style="width:450px;">                                                                                                                 '
                + '        <div class="modal-content">                                                                                                                                 '
                + '            <div class="modal-header">                                                                                                                              '
                + '                <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button>         '
                + '                <h4 class="modal-title">编辑文本</h4>                                                                                                               '
                + '            </div>                                                                                                                                                  '
                + '            <div class="modal-body">                                                                                                                                '
                + '                <div class="form-group">                                                                       '
                + '                    <label for="textName" class="col-sm-4 control-label">名称：</label>                                                                      '
                + '                    <div class="col-sm-8">                                                                       '
                + '                        <input type="text" class="form-control" id="textName">                                                                       '
                + '                    </div>                                                                       '
                + '                    <div class="clearfix"></div>                                                                       '
                + '                </div>                                                                       '
                + '                <div class="form-group">                                                                                                                            '
                + '                    <label for="fontFamily" class="col-sm-4 control-label">字体种类：</label>                                                                       '
                + '                    <div class="col-sm-8">                                                                                                                          '
                + '                        <input type="text" class="form-control" id="fontFamily">                                                                                    '
                + '                    </div>                                                                                                                                          '
                + '                    <div class="clearfix"></div>                                                                                                                    '
                + '                </div>                                                                                                                                              '
                + '                <div class="form-group">                                                                                                                            '
                + '                    <label for="fontSize" class="col-sm-4 control-label">字体大小：</label>                                                                         '
                + '                    <div class="col-sm-8">                                                                                                                          '
                + '                        <input type="text" class="form-control" id="fontSize">                                                                                      '
                + '                    </div>                                                                                                                                          '
                + '                    <div class="clearfix"></div>                                                                                                                    '
                + '                </div>                                                                                                                                              '
                + '                <div class="form-group">                                                                                                                            '
                + '                    <label for="fontColor" class="col-sm-4 control-label">字体颜色：</label>                                                                        '
                + '                    <div class="col-sm-8">                                                                                                                          '
                + '                        <input type="text" class="form-control" id="fontColor">                                                                                     '
                + '                    </div>                                                                                                                                          '
                + '                    <div class="clearfix"></div>                                                                                                                    '
                + '                </div>                                                                                                                                              '
                + '            </div>                                                                //Definition
DataBox = twaver.DataBox;
ElementBox = twaver.ElementBox;
Data = twaver.Data;
Link = twaver.Link;
Node = twaver.Node;
Property = twaver.Property;
Column = twaver.Column;
Tab = twaver.Tab;
Network = twaver.vector.Network;
Accordion = twaver.controls.Accordion;
BorderPane = twaver.controls.BorderPane;
List = twaver.controls.List;
PropertySheet = twaver.controls.PropertySheet;
SplitPane = twaver.controls.SplitPane;
TitlePane = twaver.controls.TitlePane;
Tree = twaver.controls.Tree;
var registeredImages = new Array();
demo = {};
var multiSelectImgContex = document.createElement('div');

//根据模型ID获取实例列表
function getInstanceListByModule(obj,moduleID) {   
    $('.instanceImgUl').remove();
    var pageSize = 10;
    var instanceList = searchInstanceList(moduleID,1,pageSize);
    var instanceHtml = "<ul style=\"display:none; \" class=\"instanceImgUl\">\n";
    for(var i=0;i<instanceList.length;i++){
        instanceHtml += "<li style=\"list-style: none;\"><a href=\"javascript:;\" style=\"white-space: nowrap; font-size: 14px;\" ><span class=\"instanceImgDiv\" id=\""+moduleID+"_"+instanceList[i].ID+"\" style=\"width:30px;  heigth:30px; display:inline\"></span><span class=\"instanceNameSpan\" style=\"white-space: nowrap;\" wholeName=\""+instanceList[i].名称+"\">"+instanceList[i].名称+"</span></a></li>\n"
    }
    var instanceNum = searchInstanceList(moduleID,2,pageSize).length;
    if(instanceNum==0)instanceHtml += "</ul>";
    else instanceHtml += "<li style=\"list-style: none;\"><button class=\"showMoreList\" onclick=\"showMoreList("+moduleID+","+pageSize+")\">加载更多</button></li></ul>";
    $(obj).after(instanceHtml);
    for(var j=0;j<instanceList.length;j++){
        demo.Util.addDraggableButton(document.getElementById(moduleID+"_"+instanceList[j].ID),instanceList[j].名称,instanceList[j].imagePath, 'demo.Img');	
    }
    $(".instanceImgUl").find("a").css("font-size", "14px");
    navToggle(obj);
    autoCalLength();
    $('#leftPane').parent().on('mouseup',function(){
        autoCalLength();
    })
    showMoreListStyle();
}

//显示更多实例
function showMoreList(moduleID,pageSize) {
    var currentCount = $('.instanceImgUl').children().length-1;
    var addInstanceList = searchInstanceList(moduleID,currentCount/pageSize+1,pageSize);
    var addInstanceHtml = "";
    for(var i=0;i<addInstanceList.length;i++){
        addInstanceHtml += "<li style=\"list-style: none;\"><a href=\"javascript:;\" style=\"white-space: nowrap;\" ><span class=\"instanceImgDiv\" id=\""+moduleID+"_"+addInstanceList[i].ID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span class=\"instanceNameSpan\" style=\"white-space: nowrap;\" wholeName=\""+addInstanceList[i].名称+"\">"+addInstanceList[i].名称+"</span></a></li>\n"
    }
    var addInstanceNum = searchInstanceList(moduleID,currentCount/pageSize+2,pageSize).length;
    if(addInstanceNum!=0)addInstanceHtml += "<li style=\"list-style: none;\"><button class=\"showMoreList\" onclick=\"showMoreList("+moduleID+","+pageSize+")\">加载更多</button></li>"
    $('.showMoreList').parent().remove();
    $('.instanceImgUl').append(addInstanceHtml);
    for(var j=0;j<addInstanceList.length;j++){
        demo.Util.addDraggableButton(document.getElementById(moduleID+"_"+addInstanceList[j].ID),addInstanceList[j].名称,addInstanceList[j].imagePath, 'demo.Img');	
    }
    showMoreListStyle();
}

//"显示更多"按钮鼠标效果
function showMoreListStyle() {
    $('.showMoreList').on('mouseover',function(){
        $(this).css('background','#007DD5');
        $(this).css('color','white');
    })
    $('.showMoreList').on('mouseleave',function(){
        $(this).css('background','none');
        $(this).css('color','#ABB1B7');
    })
}

//改变工具栏下拉菜单背景颜色
function changeBackgroundColor(obj) {
    $('.toggleButtonLi').css('background','white');
    $(obj).css('background','#CFCFCF');
}

//点击工具栏触发动作
function doTopoAction(name,obj) {
    var tempHtml = $(obj).find('span').eq(0).html();
    if($(obj).find('span').length <= 1){
        tempHtml = $(obj).html();
        $("#"+name+"Div").parent().css('width',$(obj).find('span').width()+40+'px');
        $("#"+name+"Div").css('width',$(obj).find('span').width()+15+'px');
    }
    $("#"+name+"Div").html(tempHtml);
    $('.toggleButtonDiv').remove();
    $('#windowMask').remove();
}

//树显示自动变换长度
function autoCalLength(){
    $('.instanceNameSpan').each(function(){
        var textContex = $(this).attr("wholeName");
        var reduceNum = 1;
        var checkWidth = true;
        var indexNum = 0;
        for(var i=0;checkWidth;i++){
            checkWidth = parseInt($('#leftPane').css('width'))-190<parseInt($(this).css('width'));
            var tempContex = $(this).html();
            var tempContexLength = tempContex.length+reduceNum;
            checkWidth?$(this).html(textContex.substring(0,tempContex.length-reduceNum-3)+'...'):tempContexLength<textContex.length?$(this).html(textContex.substring(0,tempContexLength)+(tempContexLength<textContex.length?'...':'')):$(this).html(textContex);
        }
    })
}

//模型展开前要清除之前展开模型实例内容
function moduleToggle(obj){
    $('.instanceImgUl').remove();
    navToggle(obj);
}

//树展开
function navToggle(obj) {
    var parent = $(obj).parent().parent();//获取当前页签的父级的父级
    var labeul =$(obj).parent("li").find(">ul")	 
    if ($(obj).parent().hasClass('open') == false) {
        //展开未展开
        parent.find('ul').slideUp(300);
        parent.find("li").removeClass("open")
        parent.find('li a').removeClass("active").find(".arrow").removeClass("open")
        $(obj).parent("li").addClass("open").find(labeul).slideDown(300);
        $(obj).addClass("active").find(".arrow").addClass("open")
    }else{
        $(obj).parent("li").removeClass("open").find(labeul).slideUp(300);
        if($(obj).parent().find("ul").length>0){
            $(obj).removeClass("active").find(".arrow").removeClass("open")
        }else{
            $(obj).addClass("active") 
        }
    }
}

//图标组展开
function imgListtoggle(i) {
    var k = 0;
     $(".imgListInGroup").each(function(index,element){
         if(index == i && "none" == element.style.display){
             element.style.display = "block";
             k = i;
         }else{
             element.style.display = "none";
         }
     })
     $(".imageGroupArrow").each(function(index,element){
         if(index == k && element.parentElement.nextElementSibling.style.display == "block"){
             element.style.borderLeft = "5px solid transparent";
             element.style.borderRight = "5px solid transparent";
             element.style.borderTop = "10px solid rgba(0,0,0,0.5)";
         }else{
             element.style.borderLeft = "10px solid rgba(0,0,0,0.5)";
             element.style.borderBottom = "5px solid transparent";
             element.style.borderTop = "5px solid transparent";
         }
     })
}

//分页查询
function searchInstanceList(moduleID,pageNum,pageSize){
    var instanceList = null;
    if(undefined==pageNum){
        pageNum = 1;
    }
    $.ajax({
        type: 'post',
        xhrFields:{withCredentials:true},
        url: config.webServer+'instance/queryInstance.do',
        data: {"pageSize":pageSize,"pageNum":pageNum,"moduleID":moduleID},
        async:false,
        success: function (data) {
            if (data.code == "000000") {
                instanceList = data.data.resultSet;
            } else {
                alertMsg(data.message);
            }
        },
        dataType: 'json'
    });
    return instanceList;
}

//获取当前实例最多可选层级
function getRelationshipNum(curInstanceID,topologyJson){
    var relationshipNums = {relationshipNum: []};
    var moduleID = parseInt(curInstanceID.split("_")[0]);
    var instanceID = parseInt(curInstanceID.split("_")[1]);
    if(instanceID-instanceID != 0) {
         alertMsg("当前节点未关联模型实例，不存在任何关系！");
         return;
     } else {
        //  $.ajax({
        //      type: 'post',
        //      xhrFields:{withCredentials:true},
        //      url: config.webServer+'consumeGraph/getRelationshipLevel.do',
        //      data: {"instanceID":instanceID,"moduleID":moduleID,"topologyJson":topologyJson},
        //      async:false,
        //      success: function (data) {
        //              if (data.code == "000000") {
        //                  relationshipNums = data.data;
        //              } else {
        //                  alertMsg(data.message);
        //              }
        //          },
        //          dataType: 'json'
        //      });
        var level = 5;
        for(var i = -5; i <= level; i++) {
            if(i == 0) {
                continue;
            }
            relationshipNums.relationshipNum.push(i)
        }
        console.log(relationshipNums.relationshipNum)
         return relationshipNums;
     }
}
//获取当前实例对应层级的所有关系数据
function getRelationshipList(curInstanceID,num,derection){
    var relationshipList = null;
    $.ajax({
        type: 'POST',
        xhrFields:{withCredentials:true},
        url: 'http://192.168.1.158:9999/mockjsdata/3/CMDB/getRelationshipList',
        data: {"curInstanceID":curInstanceID,"num":num,"derection":derection},
        async:false,
        success: function (data) {
            if (data["code"] == "000000") {
                relationshipList = data["data"];
            } else {

            }
        },
        dataType: 'json'
    });
    return relationshipList;
}

demo.Util = {
    registerImage: function (url, svg) {
        var image = new Image();
        image.setAttribute('crossOrigin', 'anonymous');
        image.src = url;
        var views = arguments;
        var imageName = demo.Util.getImageName(url);
        registeredImages.push(imageName);
        image.onload = function () {
            twaver.Util.registerImage(imageName, image, 50, 50, svg === true);
            image.onload = null;
            for (var i = 1; i < views.length; i++) {
                var view = views[i];
                if (view.invalidateElementUIs) {
                    view.invalidateElementUIs();
                }
                if (view.invalidateDisplay) {
                    view.invalidateDisplay();
                }
            }
        };
    },
    
    getImageName: function (url) {
        var index = url.lastIndexOf('/');
        var name = url;
        if (index >= 0) {
            name = url.substring(index + 1);
        }
        index = name.lastIndexOf('.');
        if (index >= 0) {
            name = name.substring(0, index);
        }
        return name;
    },
    appendChild: function (e, parent, top, right, bottom, left) {
        e.style.position = 'absolute';
        if (left != null) e.style.left = left + 'px';
        if (top != null) e.style.top = top + 'px';
        if (right != null) e.style.right = right + 'px';
        if (bottom != null) e.style.bottom = bottom + 'px';
        parent.appendChild(e);
    },
    addButton: function (div, name, src, callback) {
        var buttonDiv = document.createElement('div');
        $(buttonDiv).css('width', '30px');
        $(buttonDiv).css('height', '30px');
        $(buttonDiv).css('float', 'left');
        $(buttonDiv).css('margin', '0 10px 0 0 ');
        $(buttonDiv).css('padding', '0');
        
        var button = document.createElement('input');
        button.setAttribute('width', '30px');
        button.setAttribute('height', '30px');
        button.setAttribute('type', src ? 'image' : 'button');
        button.setAttribute('title', name);
        button.style.verticalAlign = 'top';
        if (src) {
            button.style.padding = '4px 4px 4px 4px';
            if (src.indexOf('/') < 0) {
                src = '../../../../../src/assets/img/toolbar/' + src + '.png';
                
            }
            $("#autoLayoutDiv").parent().css("border-right", "1px solid #000")
            button.setAttribute('src', src);
        } else {
            button.value = name;
        }
        button.addEventListener('click', callback, false);
        buttonDiv.appendChild(button);
        div.appendChild(buttonDiv);
        return buttonDiv;
    },
    addToogleButton: function (div, name, src, self) {
        var actionList = demo.Util.chooseToogleButton(name);
        var actionType = actionList[0];
        var actionZHType = null != actionList[1] ? actionList[1] : actionList[0];
        //下拉菜单是否有图标，没有图标的在点击文字的时候需要将菜单栏按钮值相应改变
        var hasImage = actionList[2];
        //下拉菜单内容是否为文本，非文本需要做处理
        var contextType = actionList[3];
        var buttonDiv = document.createElement('div');
        if (src) {
            if (src.indexOf('/') < 0) {
                src = '../../../../../src/assets/img/toolbar/' + src + '.png';
            }
        }else {
            src = '../../../../../src/assets/img/toolbar/more.png';
        }
        var buttonHtml = '<div id=\"'+name+'Div\" style=\"width:25px; height:30px;line-height:30px; float:left;\"><img style=\"width:25px;\" src=\"'+src+'\"/></div>';
        if(!hasImage){
            buttonHtml = '<div id=\"'+name+'Div\" style=\"height:30px; float:left; margin-top:6px; font-family: '+actionType[0]+'; font-size: 14px; color: rgba(0,0,0,0.60);\">'+actionType[0]+'</div>';
            if(actionType == demo.FONT_COLOR || actionType == demo.LINK_COLOR){
                buttonHtml = '<div id=\"'+name+'Div\" style=\"height:30px; float:left; margin-top:6px; font-size: 14px; color: '+actionType[0]+';\">'+actionType[0]+'</div>';
            }
        }
        buttonHtml += '<div style=\"width:0; height: 0; float:left; margin:14px 0 0 7px; border-top:4px solid  rgba(0,0,0,0.50); border-left:4px solid transparent; border-right:4px solid transparent; \"></div>';
        $(buttonDiv).html(buttonHtml);
        $(buttonDiv).css('width', '56px');
        $(buttonDiv).css('height', '30px');
        $(buttonDiv).css('float', 'left');
        $(buttonDiv).css('margin-right', '0px');
        $(buttonDiv).css('padding', '0'); 
        
        buttonDiv.addEventListener('click', function(){
            var toggleDivNum = $('#'+name+'ItemDiv').length;
            $('.toggleButtonDiv').remove();
            var mask = '<div id="windowMask" unselectable="on" style="display:display;background:#000;filter:alpha(opacity=10);opacity:0;left:0px;top:0px;position:fixed;height:100%;width:100%;overflow:hidden;z-index:10000;"></div>';
            $('body').append(mask);
            $('#windowMask').on('click',function(){
                $('#windowMask').remove();
                $(".toggleButtonDiv").remove();
                // ngthis.showChangeLabelDiv = -1;
            })
            if(0 == toggleDivNum){
                var buttonDivY = $("#"+name+"Div").position().top;
                var buttonDivX = $("#"+name+"Div").position().left;
                var toggleButtonDiv = document.createElement('div');
                $(toggleButtonDiv).attr('id',name+'ItemDiv');
                $(toggleButtonDiv).attr('class','toggleButtonDiv');
                $(toggleButtonDiv).css('z-index',10001);
                $(toggleButtonDiv).css('position',"fixed");
                $(toggleButtonDiv).css('margin-left',buttonDivX-40+'px');
                $(toggleButtonDiv).css('margin-top',buttonDivY+18+'px');   
                $(toggleButtonDiv).css('background-color','transparent');
                var divWidth = 'link' == contextType ? '200px' : '130px';
                var toggleButtonDivHtml = '<div style="width:0; height:0; border-bottom:14px solid white; border-right:7px solid transparent; border-left:7px solid transparent; margin-left:45px; ">'
                        +'                 \n</div>\n<div style="width:'+divWidth+'; border:1px rgba(0,0,0,0.10); box-shadow:2px 2px 2px 2px rgba(0,0,0,0.10); backgroud-color: white;">'
                        +'                   \n<ul style="list-style: none; background-color:transparent; margin: 0; padding: 0;">';
                for(var i = 0; i < actionType.length; i++){
                    if(hasImage){
                        toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:'+divWidth+'; height:30px; line-height:30px;background: white; margin: 0; padding: 0;" onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                            +'                       \n<span style="width:30px; height:30px; background: none;  margin: 0; padding-left: 10px; ">'
                            +'                      \n<img style="width:20px; " src="../../../../../src/assets/img/toolbar/'+actionType[i]+name+'.png"/>'
                            +'                     \n</span>'
                            +'                   \n<span style="background: none;  margin: 0; padding-left: 10px; font-family: PingFangSC-Medium; font-size: 14px; color: rgba(0,0,0,0.60); letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                            +'                 \n</li>';
                    }else{
                        if('text' == contextType){
                            toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:130px; height:30px; background: white; margin: 0; padding-top: 10px; " onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                                +'                   \n<span style="background: none;  margin: 0 0 0 10px; padding: 0; font-family: '+actionZHType[i]+'; font-size: 14px; color: '+actionType[i]+'; letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                                +'                 \n</li>';
                        }else if('color' == contextType){
                            toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:130px; height:30px; background: white; margin: 0; padding-top: 10px; " onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                                +'                   \n<span style="background: none;  margin: 0 0 0 10px; padding: 0; font-family: '+actionZHType[i]+'; font-size: 14px; color: '+actionType[i]+'; letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                                +'                 \n</li>';
                        }else{
                            toggleButtonDivHtml += '\n<li class="toggleButtonLi" style="width:130px; height:30px; background: white; margin: 0; padding-top: 10px; " onmouseover="changeBackgroundColor(this)" onclick="doTopoAction(\''+name+'\',this)">'
                                +'                   \n<span style="background: none;  margin: 0 0 0 10px; padding: 0; font-family: '+actionZHType[i]+'; font-size: 14px; color: rgba(0,0,0,0.60); letter-spacing: 0.26px;">'+actionZHType[i]+'</span>'
                                +'                 \n</li>';
                        }
                    }  
                }
                toggleButtonDivHtml += '\n</ul>\n</div>';
                $(toggleButtonDiv).html(toggleButtonDivHtml);
                div.appendChild(toggleButtonDiv);
                showMoreListStyle();
                $('.toggleButtonLi').each(function(index,element){
                    element.addEventListener('click',function(){
                        self.doAction(name,actionType[index]);
                    })
                })
            }
        }, false);
        div.appendChild(buttonDiv);
        return buttonDiv;
    },
    chooseToogleButton: function (name) {
        var actionList = new Array();
        var actionType = null;
        var actionZHType = null;
        var hasImage = true;
        var contextType = 'text';
        switch(name){
            case 'doAlign':
            actionType = demo.ALIGN_TYPE;
            actionZHType = demo.ALIGN_TYPE_ZH;
            break;
            case 'autoLayout':
            actionType = demo.LAYOUT_TYPE;
            actionZHType = demo.LAYOUT_TYPE_ZH;
            break;
            case 'changeFontType':
            actionType = demo.FONT_TYPE;
            hasImage = false;
            break;
            case 'changeFontSize':
            actionType = demo.FONT_SIZE;
            hasImage = false;
            break;
            case 'changeFontColor':
            actionType = demo.FONT_COLOR;
            hasImage = false;
            break;
            case 'changeLinkType':
            actionType = demo.LINK_TYPE;
            contextType = 'link';
            break;
            case 'changeLinkColor':
            actionType = demo.LINK_COLOR;
            hasImage = false;
            contextType = 'color';
            break;
            case 'changeLinkPattern':
            actionType = demo.LINK_PATTERN;
            actionZHType = demo.LINK_PATTERN_ZH;
            break;
            default:
            actionType = demo.ALIGN_TYPE;
            actionZHType = demo.ALIGN_TYPE_ZH;
            hasImage = true;
            contextType = 'text';
            break;
        }
        actionList.push(actionType);
        actionList.push(actionZHType);
        actionList.push(hasImage);
        actionList.push(contextType);
        return actionList;
    },
    addDraggableButton: function (div, name, src, className) {
        var image = null;
        if("demo.normalImg" == className){
            image = div.firstElementChild;
            image.setAttribute('width', '50px');
            image.setAttribute('height', '50px');
        }else{
            image = new Image();
            image.setAttribute('width', '25px');
            image.setAttribute('height', '25px');
            image.style.padding = '4px 4px 4px 4px';
            src = config.webServer.substring(0,config.webServer.length-1) + src;
        }
        var id = $(div).attr('id');
        image.setAttribute('title', name);
        image.setAttribute('draggable', 'true');
        div.parentElement.style.cursor = 'move';
        image.style.verticalAlign = 'center';
        demo.Util.registerImage(src, true);
        image.setAttribute('src', src);
        var isSelected = true;
        div.parentElement.addEventListener('click', function (e) {
            if(e.which==1&&e.ctrlKey==true&&isSelected){
                image.parentElement.parentElement.parentElement.style.backgroundColor = '#F0F0F0';
                isSelected = false;
                image.setAttribute("class","selectedImg");
            }else{
                image.parentElement.parentElement.parentElement.style.backgroundColor = '#FFFFFF';
                isSelected = true;
                image.setAttribute("class","");
            }
        });
        div.parentElement.addEventListener('dragstart', function (e) {
            var srcs = "", names = "", ids = "";
            //拖动模型
            if("moduleImgDiv" == image.parentElement.getAttribute("class")){
                if(0<$(".moduleImgDiv").parent().parent().find("span[class='instanceImgDiv']").length){
                    $(".moduleImgDiv").parent().parent().find("span[class='instanceImgDiv']").find('img').attr("class","selectedImg");
                }else{
                    alertMsg("请先展开模型实例！");
                    return;
                }
            }
            
            $(".selectedImg").each(function(index,element){
                if($(".selectedImg").length>1&&index<$(".selectedImg").length-1){
                    srcs += $(element).attr("src")+"%%";
                    names += $(element).attr("title")+"%%";
                    ids += $(element).parent().attr("id")+",";
                }else{
                    e.dataTransfer.effectAllowed = 'copy';
                    srcs += $(element).attr("src");
                    names += $(element).attr("title");
                    ids += $(element).parent().attr("id");
                }
            })
            e.dataTransfer.setData('Text', 'className:twaver.Node');
            e.dataTransfer.setData('Image', 'image:' + (!srcs?src:srcs));
            e.dataTransfer.setData('nodeName',!names?name:names);
            e.dataTransfer.setData('id',!ids?id:ids);
        }, false);
        div.appendChild(image);
        return image;
    },

    //添加节点单击是出现的详情展示
    NodeDetailInfo(pageX, pageY, toolTip) {
        if(arguments.length == 0) {
            $(".node-detail-info").remove();
        }else {
            if($(".node-detail-info")) {
                $(".node-detail-info").remove();
            }
            var divBox = document.createElement("div");
            $("#topologyRelation").append(divBox)
            
            var element = $("#moduleInstanceTopology .modal-dialog")
            if(element.length == 0) {
                element = $("#topologyRelation")
            }
            var offsetLeftPosition = element.offset();
            var moduleWidth = element.width();
            $(divBox).addClass("node-detail-info");
            // var isExit = $("#contextMunePlugin");
            if(offsetLeftPosition.left + moduleWidth < $(divBox).width() + pageX ) {
                pageX = pageX - $(divBox).width() - 36;
            }else {
                pageX = pageX + 36
            }
            pageY = pageY - $(divBox).height() / 2
            $(divBox).css({"left": pageX,"top": pageY});
            $(".node-detail-info").css({
                "transition": "height 0.5s"
            })
            var title = "<div style='width:100%;height:28px;background-color:#ccc;border:1px solid #999;text-align:center;line-height:28px;'>实例详情</div>"
            $(divBox).html(title + toolTip)
            // $(divBox).html(toolTip)
        }
        
        
    },
    
    addCheckBox: function (div, checked, name, callback) {
        var checkBox = document.createElement('input');
        checkBox.id = name;
        checkBox.type = 'checkbox';
        checkBox.style.padding = '4px 4px 4px 4px';
        checkBox.checked = checked;
        if (callback) checkBox.addEventListener('click', callback, false);
        div.appendChild(checkBox);
        var label = document.createElement('label');
        label.htmlFor = name;
        label.innerHTML = name;
        div.appendChild(label);
        return checkBox;
    },
    addInteractionComboBox: function (div, network, interaction) {
        var items = ['Default-Live', 'Default-Lazy', 'Edit-Live', 'Edit-Lazy', 'Magnify', 'None'];
        var callback = function () {
            if (this.value === 'Default-Live') {
                network.setDefaultInteractions();
            } else if (this.value === 'Default-Lazy') {
                network.setDefaultInteractions(true);
            } else if (this.value === 'Edit-Live') {
                network.setEditInteractions();
            } else if (this.value === 'Edit-Lazy') {
                network.setEditInteractions(true);
            } else if (this.value === 'Magnify') {
                network.setMagnifyInteractions();
            } else if (this.value === 'None') {
                network.setInteractions(null);
            }
        };
        return demo.Util.addComboBox(div, items, callback, interaction);
    },
    addComboBox: function (div, items, callback, value) {
        var comboBox = document.createElement('select');
        comboBox.style.verticalAlign = 'top';
        items.forEach(function (item) {
            var option = document.createElement('option');
            option.appendChild(document.createTextNode(item));
            option.setAttribute('value', item);
            comboBox.appendChild(option);
        });

        if (callback) {
            comboBox.addEventListener('change', callback, false);
        }

        if (value) {
            comboBox.value = value;
        }
        div.appendChild(comboBox);
        return comboBox;
    },
    addInput: function (div, value, name, callback) {
        var input = document.createElement('input');
        input.id = name;
        input.value = value;
        input.addEventListener('keydown', function (e) {
            if (e.keyCode == 13) {
                callback(input.value);
            }
        }, false);
        var label = document.createElement('label');
        label.htmlFor = name;
        label.innerHTML = name;
        div.appendChild(label);
        div.appendChild(input);
        return input;
    },
    randomInt: function (n) {
        return Math.floor(Math.random() * n);
    },
    randomColor: function () {
        var r = demo.Util.randomInt(255);
        var g = demo.Util.randomInt(255);
        var b = demo.Util.randomInt(255);
        return '#' + demo.Util._formatNumber((r << 16) | (g << 8) | b);
    },
    createColor: function (rgb, a) {
        if (typeof rgb == 'string' && rgb.indexOf('#') == 0) {
            rgb = parseInt(rgb.substring(1, rgb.length), 16);
        }
        var r = (rgb >> 16) & 0xFF;
        var g = (rgb >> 8) & 0xFF;
        var b = rgb & 0xFF;
        return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
    },
    _formatNumber: function (value) {
        var result = value.toString(16);
        while (result.length < 6) {
            result = '0' + result;
        }
        return result;
    },
    _addProperty: function (box, propertyName, category, name, proprtyType) {
        var property = new twaver.Property();
        property.setCategoryName(category);
        if (!name) {
            name = demo.Util._getNameFromPropertyName(propertyName);
        }
        property.setName(name);
        property.setEditable(true);
        property.setPropertyType(proprtyType);
        property.setPropertyName(propertyName);

        var valueType;
        if (proprtyType === 'style') {
            valueType = twaver.SerializationSettings.getStyleType(propertyName);
        } else if (proprtyType === 'client') {
            valueType = twaver.SerializationSettings.getClientType(propertyName);
        } else {
            valueType = twaver.SerializationSettings.getPropertyType(propertyName);
        }
        if (valueType) {
            property.setValueType(valueType);
        }

        box.add(property);
        return property;
    },
    _getNameFromPropertyName: function (propertyName) {
        var names = propertyName.split('.');
        var name = '';
        for (var i = 0; i < names.length; i++) {
            if (names[i].length > 0) {
                name += names[i].substring(0, 1).toUpperCase() + names[i].substring(1, names[i].length);
            }
            if (i < names.length - 1) {
                name += ' ';
            }
        }
        return name;
    },
    formatDate: function (date, format) {
        var o = {
            'M+': date.getMonth() + 1,
            'd+': date.getDate(),
            'h+': date.getHours(),
            'm+': date.getMinutes(),
            's+': date.getSeconds(),
            'q+': Math.floor((date.getMonth() + 3) / 3),
            'S': date.getMilliseconds()
        };
        if (/(y+)/.test(format))
            format = format.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp('(' + k + ')').test(format))
                format = format.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)));
        return format;
    },
    getPropertyName: function (e) {
        var name = e.property;
        if (name.indexOf('C:') == 0) {
            return name.substring(2, name.length);
        }
        if (name.indexOf('S:') == 0) {
            return name.substring(2, name.length);
        }
        return name;
    },
    align: function (elements, alignType) {
        if (!alignType) {
            throw new Error("align type can't be null");
        }
        elements = demo.Util._checkAndFilter(elements);
        if (elements == null) {
            return;
        }
        var bounds = demo.Util._getBounds(elements);
        if (bounds == null || bounds.x == Number.MAX_VALUE) {
            return;
        }
        alignType = alignType.toLowerCase();
        elements.forEach(function (node, index, array) {
            if (!(node instanceof twaver.Node)) {
                return;
            }
            var x = node.getX();
            var y = node.getY();
            switch (alignType) {
                case 'left':
                    x = bounds.x;
                    break;
                case 'right':
                    x = bounds.x + bounds.width - node.getWidth();
                    break;
                case 'top':
                    y = bounds.y;
                    break;
                case 'bottom':
                    y = bounds.y + bounds.height - node.getHeight();
                    break;
                case 'horizontalcenter':
                    x = bounds.x + (bounds.x + bounds.width - bounds.x - node.getWidth()) / 2;
                    break;
                case 'verticalcenter':
                    y = bounds.y + (bounds.y + bounds.height - bounds.y - node.getHeight()) / 2;
                    break;
            }
            node.setLocation(x, y);
        });
    },
    evenSpace: function (elements, isHorizontal, isEvenGap) {
        if (!isEvenGap) {
            isEvenGap = true;
        }
        elements = demo.Util._checkAndFilter(elements);
        if (elements == null) {
            return;
        }
        var bounds = demo.Util._getBounds(elements);
        if (bounds == null || bounds.x == Number.MAX_VALUE) {
            return;
        }
        elements.sort(function (item1, item2) {
            return isHorizontal ? (item1.getX() - item2.getX()) : (item1.getY() - item2.getY());
        });

        var count = elements.length;
        var lastItem = elements[count - 1];
        var gap;
        if (isEvenGap) {
            var realSize = 0;
            elements.forEach(function (item, index, array) {
                realSize += isHorizontal ? item.getWidth() : item.getHeight();
            });
            gap = ((isHorizontal ? bounds.width : bounds.height) - realSize) / (count - 1);
        } else {
            gap = (isHorizontal ? (bounds.width - lastItem.getWidth()) : (bounds.height - lastItem.getHeight())) / (count - 1);
        }
        var currentLocation = isHorizontal ? bounds.x : bounds.y;

        elements.forEach(function (node, index, array) {
            if (!(node instanceof twaver.Node)) {
                return;
            }
            if (isHorizontal) {
                node.setLocation(currentLocation + index * gap, node.getY());
            } else {
                node.setLocation(node.getX(), currentLocation + index * gap);
            }
            if (isEvenGap) {
                currentLocation += isHorizontal ? node.getWidth() : node.getHeight();
            }
        });
    },
    createLoadingImg(eleID, self, isShow) {
            var div = document.createElement("div");
            $(div).addClass("loading-img");
            var width = $(eleID).find("canvas").width()
            var height = $(eleID).find("canvas").height();
            $(div).css({
                "height": height,
                "width": width,
                "position": "absolute",
                "backgroundColor":"rgba(0,0,0,.1)",
                "bottom": "0",
                "left": "50%",
                "transform": "translate(-50%)",
                "display": isShow
            })
            var img = '<div class="loader">'
            for(var i = 0; i < 8; i++) {
                img += "<div class='side'></div>"
            }
            img += "</div>"
            $(div).html(img)
            $(eleID).append(div)
        
       
    },
    _checkAndFilter: function (elements) {
        if (!elements || elements.length == 0) {
            return null;
        }
        elements = elements.filter(function (item, index, array) {
            return item instanceof twaver.Node;
        });
        if (elements.length <= 1) {
            return null;
        }
        return elements;
    },
    _getBounds: function (elements) {
        var xMin = Number.MAX_VALUE;
        var xMax = Number.MIN_VALUE;
        var yMin = Number.MAX_VALUE;
        var yMax = Number.MIN_VALUE;

        elements.forEach(function (node, index, array) {
            if (node instanceof twaver.Node) {
                var x = node.getX();
                xMin = Math.min(x, xMin);
                var width = node.getWidth();
                xMax = Math.max(x + width, xMax);
                var y = node.getY();
                yMin = Math.min(y, yMin);
                var height = node.getHeight();
                yMax = Math.max(y + height, yMax);
            }
        });
        return { x: xMin, y: yMin, width: xMax - xMin, height: yMax - yMin };
    },
    initPropertySheet: function (sheet) {
        sheet.setEditable(true);
        var sheetBox = sheet.getPropertyBox();

        var EnumInfoFunction = function (data) {
            if (data instanceof twaver.Node) {
                return demo.NODE_ATTACHMENT_POSITION_TYPE;
            } else if (data instanceof twaver.Link) {
                return demo.LINK_ATTACHMENT_POSITION_TYPE;
            }
        };

        var isElementVisible = function (data) {
            return data instanceof twaver.Element;
        };
        var addElementProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Basic', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addElementProperty('id', 'accessor', false);
        addElementProperty('name', 'accessor', true);
        addElementProperty('icon', 'accessor', true);
        addElementProperty('toolTip', 'accessor', true);
        addElementProperty('parent', 'accessor', false);
        addElementProperty('layerId', 'accessor', true);
        addElementProperty('whole.alpha');
        addElementProperty('network.label');
        addElementProperty('inner.color');

        var addLabelProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Label', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addLabelProperty('label.alpha');
        addLabelProperty('label.color');
        addLabelProperty('label.font',true);
        addLabelProperty('label.position').setEnumInfo(EnumInfoFunction);
        addLabelProperty('label.direction').setEnumInfo(demo.ATTACHMENT_DIRECTION_TYPE);
        addLabelProperty('label.corner.radius');
        addLabelProperty('label.pointer.length');
        addLabelProperty('label.pointer.width');
        addLabelProperty('label.xoffset');
        addLabelProperty('label.yoffset');
        addLabelProperty('label.padding');
        addLabelProperty('label.padding.left');
        addLabelProperty('label.padding.right');
        addLabelProperty('label.padding.top');
        addLabelProperty('label.padding.bottom');
        addLabelProperty('label.fill');
        addLabelProperty('label.fill.color');
        addLabelProperty('label.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addLabelProperty('label.gradient.color');
        addLabelProperty('label.outline.width');
        addLabelProperty('label.outline.color');
        addLabelProperty('label.cap').setEnumInfo(demo.CAP_TYPE);
        addLabelProperty('label.join').setEnumInfo(demo.JOIN_TYPE);
        addLabelProperty('label.shadowable');

        var addSelectProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Select', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addSelectProperty('select.style').setEnumInfo(demo.SELECT_TYPE);
        addSelectProperty('select.color');
        addSelectProperty('select.shape').setEnumInfo(demo.SHAPE_TYPE);
        addSelectProperty('select.width');
        addSelectProperty('select.padding');
        addSelectProperty('select.padding.left');
        addSelectProperty('select.padding.right');
        addSelectProperty('select.padding.top');
        addSelectProperty('select.padding.bottom');
        addSelectProperty('select.cap').setEnumInfo(demo.CAP_TYPE);
        addSelectProperty('select.join').setEnumInfo(demo.JOIN_TYPE);

        var addShadowProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Shadow', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addShadowProperty('shadow.color');
        addShadowProperty('shadow.xoffset');
        addShadowProperty('shadow.yoffset');
        addShadowProperty('shadow.blur');

        var addAlarmProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Alarm', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addAlarmProperty('alarm.alpha');
        addAlarmProperty('alarm.color');
        addAlarmProperty('alarm.font');
        addAlarmProperty('alarm.position').setEnumInfo(EnumInfoFunction);
        addAlarmProperty('alarm.direction').setEnumInfo(demo.ATTACHMENT_DIRECTION_TYPE);
        addAlarmProperty('alarm.corner.radius');
        addAlarmProperty('alarm.pointer.length');
        addAlarmProperty('alarm.pointer.width');
        addAlarmProperty('alarm.xoffset');
        addAlarmProperty('alarm.yoffset');
        addAlarmProperty('alarm.padding');
        addAlarmProperty('alarm.padding.left');
        addAlarmProperty('alarm.padding.right');
        addAlarmProperty('alarm.padding.top');
        addAlarmProperty('alarm.padding.bottom');
        addAlarmProperty('alarm.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addAlarmProperty('alarm.gradient.color');
        addAlarmProperty('alarm.outline.width');
        addAlarmProperty('alarm.outline.color');
        addAlarmProperty('alarm.cap').setEnumInfo(demo.CAP_TYPE);
        addAlarmProperty('alarm.join').setEnumInfo(demo.JOIN_TYPE);
        addAlarmProperty('alarm.shadowable');

        var addIconsProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Icons', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isElementVisible;
            return property;
        };
        addIconsProperty('icons.names');
        addIconsProperty('icons.colors');
        addIconsProperty('icons.position').setEnumInfo(EnumInfoFunction);
        addIconsProperty('icons.orientation').setEnumInfo(demo.ORIENTATION_TYPE);
        addIconsProperty('icons.xoffset');
        addIconsProperty('icons.yoffset');
        addIconsProperty('icons.xgap');
        addIconsProperty('icons.ygap');

        var isNodeVisible = function (data) {
            return data instanceof twaver.Node;
        };
        var addNodeProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Node', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isNodeVisible;
            return property;
        };
        addNodeProperty('image', 'accessor', true);
        addNodeProperty('x', 'accessor', true).setValueType('number');
        addNodeProperty('y', 'accessor', true).setValueType('number');
        addNodeProperty('width', 'accessor', true);
        addNodeProperty('height', 'accessor', true);
        addNodeProperty('body.type').setEnumInfo(demo.BODY_TYPE);
        addNodeProperty('angle', 'accessor', true);

        var addImageProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Image', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isNodeVisible;
            return property;
        };
        addImageProperty('image.padding');
        addImageProperty('image.padding.left');
        addImageProperty('image.padding.right');
        addImageProperty('image.padding.top');
        addImageProperty('image.padding.bottom');

        var addVectorProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Vector', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isNodeVisible;
            return property;
        };
        addVectorProperty('vector.shape').setEnumInfo(demo.SHAPE_TYPE);
        addVectorProperty('vector.fill');
        addVectorProperty('vector.fill.color');
        addVectorProperty('vector.outline.width');
        addVectorProperty('vector.outline.pattern');
        addVectorProperty('vector.outline.color');
        addVectorProperty('vector.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addVectorProperty('vector.gradient.color');
        addVectorProperty('vector.padding');
        addVectorProperty('vector.padding.left');
        addVectorProperty('vector.padding.right');
        addVectorProperty('vector.padding.top');
        addVectorProperty('vector.padding.bottom');
        addVectorProperty('vector.cap').setEnumInfo(demo.CAP_TYPE);
        addVectorProperty('vector.join').setEnumInfo(demo.JOIN_TYPE);
        addVectorProperty('vector.deep');

        var isLinkVisible = function (data) {
            return data instanceof twaver.Link;
        };
        var addLinkProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Link', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isLinkVisible;
            return property;
        };
        addLinkProperty('fromNode', 'accessor', false);
        addLinkProperty('toNode', 'accessor', false);
        addLinkProperty('link.color');
        addLinkProperty('link.width');
        addLinkProperty('link.cap').setEnumInfo(demo.CAP_TYPE);
        addLinkProperty('link.join').setEnumInfo(demo.JOIN_TYPE);
        addLinkProperty('link.type').setEnumInfo(demo.LINK_TYPE);
        addLinkProperty('link.pattern');
        addLinkProperty('link.extend');
        addLinkProperty('link.control.point');
        addLinkProperty('link.bundle.id');
        addLinkProperty('link.bundle.enable');
        addLinkProperty('link.bundle.expanded');
        addLinkProperty('link.bundle.independent');
        addLinkProperty('link.bundle.offset');
        addLinkProperty('link.bundle.gap');
        addLinkProperty('link.looped.gap');
        addLinkProperty('link.looped.direction').setEnumInfo(demo.DIRECTION_TYPE);
        addLinkProperty('link.looped.type').setEnumInfo(demo.LINK_LOOPED_TYPE);
        addLinkProperty('link.from.position').setEnumInfo(demo.POSITION_TYPE);
        addLinkProperty('link.from.xoffset');
        addLinkProperty('link.from.yoffset');
        addLinkProperty('link.from.at.edge');
        addLinkProperty('link.to.position').setEnumInfo(demo.POSITION_TYPE);
        addLinkProperty('link.to.xoffset');
        addLinkProperty('link.to.yoffset');
        addLinkProperty('link.to.at.edge');
        addLinkProperty('link.split.by.percent');
        addLinkProperty('link.split.percent');
        addLinkProperty('link.split.value');
        addLinkProperty('link.corner').setEnumInfo(demo.LINK_CORNER_TYPE);
        addLinkProperty('link.xradius');
        addLinkProperty('link.yradius');
        addLinkProperty('link.flow');
        addLinkProperty('link.flow.converse');
        addLinkProperty('link.flow.stepping');
        addLinkProperty('link.flow.color');

        var addLinkHandleProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Link Handle', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isLinkVisible;
            return property;
        };
        addLinkHandleProperty('link.handler.alpha');
        addLinkHandleProperty('link.handler.color');
        addLinkHandleProperty('link.handler.font');
        addLinkHandleProperty('link.handler.position').setEnumInfo(EnumInfoFunction);
        addLinkHandleProperty('link.handler.direction').setEnumInfo(demo.ATTACHMENT_DIRECTION_TYPE);
        addLinkHandleProperty('link.handler.corner.radius');
        addLinkHandleProperty('link.handler.pointer.length');
        addLinkHandleProperty('link.handler.pointer.width');
        addLinkHandleProperty('link.handler.xoffset');
        addLinkHandleProperty('link.handler.yoffset');
        addLinkHandleProperty('link.handler.padding');
        addLinkHandleProperty('link.handler.padding.left');
        addLinkHandleProperty('link.handler.padding.right');
        addLinkHandleProperty('link.handler.padding.top');
        addLinkHandleProperty('link.handler.padding.bottom');
        addLinkHandleProperty('link.handler.fill');
        addLinkHandleProperty('link.handler.fill.color');
        addLinkHandleProperty('link.handler.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addLinkHandleProperty('link.handler.gradient.color');
        addLinkHandleProperty('link.handler.outline.width');
        addLinkHandleProperty('link.handler.outline.color');
        addLinkHandleProperty('link.handler.cap').setEnumInfo(demo.CAP_TYPE);
        addLinkHandleProperty('link.handler.join').setEnumInfo(demo.JOIN_TYPE);
        addLinkHandleProperty('link.handler.shadowable');

        var addLinkArrowProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Link Arrow', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isLinkVisible;
            return property;
        };
        addLinkArrowProperty('fromArrow');        
        addLinkArrowProperty('arrow.from');
        addLinkArrowProperty('arrow.from.fill');
        addLinkArrowProperty('arrow.from.shape').setEnumInfo(demo.ARROW_SHAPE_TYPE);
        addLinkArrowProperty('arrow.from.color');
        addLinkArrowProperty('arrow.from.xoffset');
        addLinkArrowProperty('arrow.from.yoffset');
        addLinkArrowProperty('arrow.from.width');
        addLinkArrowProperty('arrow.from.height');
        addLinkArrowProperty('arrow.from.outline.color');
        addLinkArrowProperty('arrow.from.outline.width');
        addLinkArrowProperty('arrow.from.at.edge');

        addLinkArrowProperty('toArrow');
        addLinkArrowProperty('arrow.to');
        addLinkArrowProperty('arrow.to.fill');
        addLinkArrowProperty('arrow.to.shape').setEnumInfo(demo.ARROW_SHAPE_TYPE);
        addLinkArrowProperty('arrow.to.color');
        addLinkArrowProperty('arrow.to.xoffset');
        addLinkArrowProperty('arrow.to.yoffset');
        addLinkArrowProperty('arrow.to.width');
        addLinkArrowProperty('arrow.to.height');
        addLinkArrowProperty('arrow.to.outline.color');
        addLinkArrowProperty('arrow.to.outline.width');
        addLinkArrowProperty('arrow.to.at.edge');

        var isFollowerVisible = function (data) {
            return data instanceof twaver.Follower;
        };
        var addFollowerProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Follower', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isFollowerVisible;
            return property;
        };
        addFollowerProperty('host', 'accessor', false);
        addFollowerProperty('follower.row.index');
        addFollowerProperty('follower.column.index');
        addFollowerProperty('follower.row.span');
        addFollowerProperty('follower.column.span');
        addFollowerProperty('follower.padding');
        addFollowerProperty('follower.padding.left');
        addFollowerProperty('follower.padding.right');
        addFollowerProperty('follower.padding.top');
        addFollowerProperty('follower.padding.bottom');

        var isGroupVisible = function (data) {
            return data instanceof twaver.Group;
        };
        var addGroupProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Group', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isGroupVisible;
            return property;
        };
        addGroupProperty('expanded', 'accessor', true);
        addGroupProperty('group.shape').setEnumInfo(demo.SHAPE_TYPE);
        addGroupProperty('group.fill');
        addGroupProperty('group.fill.color');
        addGroupProperty('group.outline.width');
        addGroupProperty('group.outline.color');
        addGroupProperty('group.gradient').setEnumInfo(demo.GRADIENT_TYPE);
        addGroupProperty('group.gradient.color');
        addGroupProperty('group.padding');
        addGroupProperty('group.padding.left');
        addGroupProperty('group.padding.right');
        addGroupProperty('group.padding.top');
        addGroupProperty('group.padding.bottom');
        addGroupProperty('group.cap').setEnumInfo(demo.CAP_TYPE);
        addGroupProperty('group.join').setEnumInfo(demo.JOIN_TYPE);
        addGroupProperty('group.deep');

        var isGridVisible = function (data) {
            return data instanceof twaver.Grid;
        };
        var addGridProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Grid', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isGridVisible;
            return property;
        };
        addGridProperty('grid.row.count');
        addGridProperty('grid.column.count');
        addGridProperty('grid.row.percents');
        addGridProperty('grid.column.percents');
        addGridProperty('grid.border');
        addGridProperty('grid.border.left');
        addGridProperty('grid.border.right');
        addGridProperty('grid.border.top');
        addGridProperty('grid.border.bottom');
        addGridProperty('grid.padding');
        addGridProperty('grid.padding.left');
        addGridProperty('grid.padding.right');
        addGridProperty('grid.padding.top');
        addGridProperty('grid.padding.bottom');
        addGridProperty('grid.fill');
        addGridProperty('grid.fill.color');
        addGridProperty('grid.deep');
        addGridProperty('grid.cell.deep');

        var isShapeLinkVisible = function (data) {
            return data instanceof twaver.ShapeLink;
        };
        var addShapeLinkProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'ShapeLink', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isShapeLinkVisible;
            return property;
        };
        addShapeLinkProperty('points', 'accessor', false);
        addShapeLinkProperty('shapelink.type').setEnumInfo(demo.SHAPELINK_TYPE);

        var isShapeNodeVisible = function (data) {
            return data instanceof twaver.ShapeNode;
        };
        var addShapeNodeProperty = function (propertyName, propertyType, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'ShapeNode', null, propertyType == null ? 'style' : propertyType);
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isShapeNodeVisible;
            return property;
        };
        addShapeNodeProperty('points', 'accessor', false);
        addShapeNodeProperty('segments', 'accessor', false);
        addShapeNodeProperty('shapenode.closed');

        var isBusVisible = function (data) {
            return data instanceof twaver.Bus;
        };
        var addBusProperty = function (propertyName, editable) {
            var property = demo.Util._addProperty(sheetBox, propertyName, 'Bus', null, 'style');
            property.setEditable(editable == null ? true : editable);
            property.isVisible = isBusVisible;
            return property;
        };
        addBusProperty('bus.style').setEnumInfo(demo.BUS_STYLE_TYPE);
    },

    _createElement: function (network, className, centerLocation, imageSrc, vectorShape, data) {
        var element = null;
        if (data) {
            var nodeNames = data.getData('nodeName').split("%%");
            var ids = data.getData('id').split(",");
            var imageName0 = imageSrc.split("%%")[0];
            nodeNames.forEach(function(value,index){
                var nodeNames = value;
                var id = 0 == ids[index].indexOf('normalImgID_') ? null : ids[index];
                var nodeName = value;
                if(network.getElementBox().containsById (id)){
                    alertMsg("当前实例("+nodeName+")已存在，请选择其他节点！");
                    return;
                }
                if (id == '-1') return;
                var type = data.getData('type');
                if (id) element = twaver.Util.newInstance(className,id);
                else element = twaver.Util.newInstance(className);
                if (nodeName) element.setName(nodeName);
                if (id) element.setClient('id', id);
                if (type) element.setClient('type', type);
                element.setStyle('lable.font', '12px Arial');
                element.setStyle('lable.color', 'black');
                
                if (imageName0) {
                    var imageName = demo.Util.getImageName(imageName0);
                    var imageSrc = config.webServer+'icons/' + imageName+'.png';
                    demo.Util.registerImage(imageSrc, true);
                    if (imageName != 'node_icon')
                        element.setImage(imageName);
                }
                if (vectorShape) {
                    element.setStyle('body.type', 'vector');
                    element.setStyle('vector.shape', vectorShape);
                }
                if(index > 0){
                    centerLocation.y = centerLocation.y+120;
                }
                element.setCenterLocation(centerLocation);
                element.setParent(network.getCurrentSubNetwork());
                network.getElementBox().add(element);
                network.getElementBox().getSelectionModel().setSelection(element);
            })          
        }       
    },
    isFullScreenSupported: function () {
        var docElm = document.documentElement;
        return docElm.requestFullscreen || docElm.webkitRequestFullScreen || docElm.mozRequestFullScreen;
    },
    toggleFullscreen: function () {
        if (demo.Util.isFullScreenSupported()) {
            var fullscreen = document.fullscreen || document.mozFullScreen || document.webkitIsFullScreen;
            if (!fullscreen) {
                var docElm = document.documentElement;
                if (docElm.requestFullscreen) { 
                    docElm.requestFullscreen();
                } else if (docElm.webkitRequestFullScreen) {
                    docElm.webkitRequestFullScreen(Element.ALLOW_KEYBOARD_INPUT);
                } else if (docElm.mozRequestFullScreen) {
                    docElm.mozRequestFullScreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.mozCancelFullScreen) {
                    document.mozCancelFullScreen();
                } else if (document.webkitCancelFullScreen) {
                    document.webkitCancelFullScreen();
                }
            }
        }
    },
    addDbButton(ele, self) {
        var params = self.params
        console.log(params)
        var _this = this;
        var buttonDiv = document.createElement("div");
        $(buttonDiv).css({
            "margin-top": "-10px",
            "position": "absolute",
            "right": "0",
            "height": "44px",
            "padding": "8px",
             "margin-right": "30px"
        })
        var btn = "<button class='export-btn share-topo' data-topoid='topoID' style='margin-right:20px'>分享</button>" +
        "<button  class='push-btn publish-topo' data-topoid='topoID'>发布</button>"
        $(buttonDiv).html(btn)
        ele.appendChild(buttonDiv); 
        var box = document.createElement("div");
        $(box).css({
            "width": "400px",
            "backgroundColor": "rgb(242, 242, 242)",
            "position": "absolute",
            "top": "44px",
            "right": "-400px",
            "display": "none",
            "opacity": "0"
        })
        $(ele).on("click", ".share-topo", function() {
            $.ajax({
                url: config.webServer + "maintainGroup/getMaintainGroupList.do?",
                xhrFields:{withCredentials:true},
                type: "post",
                data: {
                    inThisGroup: true,
                    pageSize: 9999
                },
                success: function(data) {
                    if(data.code === "000000") {
                        console.log(data)
                        var arr = data.data.resultSet;
                        var data = [];
                        var btnBox = "<button class='btn btn-info close-box' data-topoid='topoID' style='height:28px; margin:0 10px;background:#007BD4;line-height: 1'>取消</button>" +
                        "<button  class='btn btn-info send-share-message' data-topoid='topoID' style='height:28px; background:#007BD4;line-height: 1'>确定</button>"
            
                        $(box).show().stop().animate({
                            right: "0",
                            opacity: "1"
                        }, 500);
                        var select = "<div style='height: 44px; background-color:rgb(58, 110, 255);width:100%;color:white;font-size:14px;line-height:44px;text-align:center;'>分享至维护组</div><div style='padding:20px 10%;width: 100%;'><select id='e9'>" 
                        for(var i = 0; i < arr.length; i++) {
                            data.push({id: arr[i].maintainGroupID, tag: arr[i].groupName})
                            select += "<option data-id=" + arr[i].maintainGroupID +" value='" + arr[i].maintainGroupID +"'>" + arr[i].groupName + "</option>"
                        }
                        select += "</select></div>" + "<div class='pull-right' style='width:40%;padding:20px 0;'>" + btnBox + "</div>"
                        $(box).html(select);
                        var id = [];
                        var arrlist = arr.filter(function(v, i) {
                            return params.groupID.indexOf(v.maintainGroupID) > -1
                        });
                        
                        for(var i = 0; i < arrlist.length; i++) {
                            id.push(arrlist[i].maintainGroupID)
                        }
                        var oMuneIcon = $("#e9").select2({
                            width: "100%",
                            multiple: true,
                        });
                        oMuneIcon.val(id).trigger("change")
                    }
                },
                dataType: "json"
            })
        })
        $(ele).on("click", ".close-box", function() {
            $(box).stop().animate({ right: "-400"}, 500, function() {
                $(box).hide()
            })
        })
        $(ele).on("click", ".send-share-message", function() {
            var paramID = $("#e9").select2("val");
            $.ajax({
                url: config.webServer + "consumeGraph/modifyConsumeGraph.do?",
                type: "post",
                xhrFields:{withCredentials:true},
                data: {"consumeGraphID": params.consumeGraphID, "groupID": paramID.join(",")},
                success: function (e) {
                    if (e.code == '000000') {
                        swal("分享成功", "请继续操作！", "success")
                    } else {
                        swal("分享失败", "请继续操作！", "error")
                    }
                    $(box).stop().animate({right: "-400"}, 500, function() {
                        $(box).hide()
                    })
                },
                dataType: "json"
            })
        })
        $(ele).on("click", ".publish-topo", function() {
            if($(box)) {
                $(box).stop().animate({right: "-400"}, 500, function() {
                    $(box).hide()
                })
            }
            swal({
                title: '确定要发布吗？',
                type: "warning",
                showCancelButton: true,
                confirmButtonClass: "btn-info",
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                closeOnConfirm: false,
                closeOnCancel: true
            },
                function (isConfirm) {
                    if(isConfirm) {
                        $.ajax({
                            url: config.webServer + "consumeGraph/modifyConsumeGraph.do?",
                            type: "post",
                            xhrFields:{withCredentials:true},
                            data: {"isIssued": 1, "consumeGraphID": params.consumeGraphID},
                            success: function (e) {
                                if (e.code == '000000') {
                                    setTimeout(function() {
                                        swal("发布成功", "请继续操作！", "success")
                                    }, 0)
                                    
                                } else {
                                    swal("发布失败", "请继续操作！", "success")
                                }
                            },
                            dataType: "json"
                        })
                    }
                })
        })
        ele.appendChild(box)
        return buttonDiv;
    },
    renderToolTip(data) {
        // var toolTipObject = data;
        if(data) {
            var n = 0;
            var toolTipX = "<span class='tooltip-detail-property' >模型名称：</span>"  + "<span class='tooltip-detail-value'>" + data.moduleName + "</span><br>" + 
                        "<span class='tooltip-detail-property' >实例名称：</span>"  + "<span class='tooltip-detail-value'>" + data.名称 + "</span><br>"
            for(var key in data) {
                if(key.indexOf("ID") == -1 
                    && key.indexOf("imagePath") == -1
                    && key.indexOf("name2") == -1
                    && key.indexOf("名称") == -1 && key.indexOf("moduleName") == -1
                ) {
                    toolTipX += "<span class='tooltip-detail-property' >" + key + "：</span>"  + "<span class='tooltip-detail-value'>" + data[key] + "</span><br>"
                    n++
                }
                if(n >= 14) {
                    n = 0;
                    break;
                }
            }
        }
        return toolTipX;
    }
};
demo.SHAPE_TYPE = ['rectangle', 'oval', 'roundrect', 'star', 'triangle', 'circle', 'hexagon', 'pentagon', 'diamond'];
demo.GRADIENT_TYPE = ['linear.east', 'linear.north', 'linear.northeast', 'linear.northwest', 'linear.south', 'linear.southeast', 'linear.southwest', 'linear.west', 'none', 'radial.center', 'radial.east', 'radial.north', 'radial.northeast', 'radial.northwest', 'radial.south', 'radial.southeast', 'radial.southwest', 'radial.west', 'spread.antidiagonal', 'spread.diagonal', 'spread.east', 'spread.horizontal', 'spread.north', 'spread.south', 'spread.vertical', 'spread.west'];
demo.DIRECTION_TYPE = ['northwest', 'north', 'northeast', 'east', 'west', 'south', 'southwest', 'southeast'];
demo.ATTACHMENT_DIRECTION_TYPE = ['aboveleft', 'aboveright', 'belowleft', 'belowright', 'leftabove', 'leftbelow', 'rightabove', 'rightbelow', 'above', 'below', 'left', 'right'];
demo.POSITION_TYPE = ['topleft.topleft', 'top.top', 'topright.topright', 'right.right', 'left.left', 'bottom.bottom', 'bottomleft.bottomleft', 'bottomright.bottomright'];
demo.NODE_ATTACHMENT_POSITION_TYPE = ['hotspot',
    'topleft.topleft',
    'topleft.topright',
    'top.top',
    'topright.topleft',
    'topright.topright',
    'topleft',
    'top',
    'topright',
    'topleft.bottomleft',
    'topleft.bottomright',
    'top.bottom',
    'topright.bottomleft',
    'topright.bottomright',
    'left.left',
    'left',
    'left.right',
    'center',
    'right.left',
    'right',
    'right.right',
    'bottomleft.topleft',
    'bottomleft.topright',
    'bottom.top',
    'bottomright.topleft',
    'bottomright.topright',
    'bottomleft',
    'bottom',
    'bottomright',
    'bottomleft.bottomleft',
    'bottomleft.bottomright',
    'bottom.bottom',
    'bottomright.bottomleft',
    'bottomright.bottomright'];
demo.LINK_ATTACHMENT_POSITION_TYPE = ['hotspot',
    'from',
    'to',
    'topleft.topleft',
    'topleft.topright',
    'top.top',
    'topright.topleft',
    'topright.topright',
    'topleft',
    'top',
    'topright',
    'topleft.bottomleft',
    'topleft.bottomright',
    'top.bottom',
    'topright.bottomleft',
    'topright.bottomright',
    'left.left',
    'left',
    'left.right',
    'center',
    'right.left',
    'right',
    'right.right',
    'bottomleft.topleft',
    'bottomleft.topright',
    'bottom.top',
    'bottomright.topleft',
    'bottomright.topright',
    'bottomleft',
    'bottom',
    'bottomright',
    'bottomleft.bottomleft',
    'bottomleft.bottomright',
    'bottom.bottom',
    'bottomright.bottomleft',
    'bottomright.bottomright'];
demo.LINK_TYPE = ['arc', 'flexional', 'orthogonal', 'extend.top', 'extend.left', 'extend.bottom', 'extend.right'];
// demo.LINK_TYPE = ['arc', 'triangle', 'parallel', 'flexional', 'flexional.horizontal', 'flexional.vertical', 'orthogonal', 'orthogonal.horizontal', 'orthogonal.vertical', 'orthogonal.H.V', 'orthogonal.V.H', 'extend.top', 'extend.left', 'extend.bottom', 'extend.right'];
demo.LINK_COLOR = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'black', 'grey', 'pink'];
demo.LINK_PATTERN = ['solid', 'dash1', 'dash2', 'dash3', 'dash4', 'dash5'];
demo.LINK_PATTERN_ZH = ['实线', '虚线1', '虚线2', '虚线3', '虚线4', '虚线5'];
demo.LINK_LOOPED_TYPE = ['arc', 'rectangle'];
demo.LINK_CORNER_TYPE = ['none', 'round', 'bevel'];

demo.ALIGN_TYPE = ['left', 'right', 'top', 'bottom', 'horizontalcenter', 'verticalcenter', 'leftright','topbottom'];
demo.ALIGN_TYPE_ZH = ['左对齐', '右对齐', '顶部对齐', '底部对齐', '水平居中', '垂直居中', '横向分布','垂直分布'];
demo.LAYOUT_TYPE = ['round', 'hierarchic', 'symmetry'];
demo.LAYOUT_TYPE_ZH = ['环形布局', '层级布局', '有机布局'];
demo.FONT_TYPE = ['Arial', 'Courier New', 'Georgia', 'Helvetica', 'Impact', 'Lucida Console', 'Monaco', 'Tahoma', 'Time News Roman', 'Trebuchet MS', 'Verdana', '微软雅黑', '宋体', '黑体'];
demo.FONT_SIZE = ['12px', '14px', '16px', '18px', '24px', '30px', '36px'];
demo.FONT_COLOR = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'black', 'grey', 'pink'];
demo.FONT_PROPERTY = ['left', 'right', 'top', 'bottom', 'horizontalcenter', 'verticalcenter', 'leftright',];
demo.LINK_PROPERTY = ['left', 'right', 'top', 'bottom', 'horizontalcenter', 'verticalcenter', 'leftright',];
// demo.Util.addDraggableButton(this.toolbar, 'Create Text', 'text_icon.png', 'demo.Text');
// demo.Util.addDraggableButton(this.toolbar, 'Create Image', 'export.png', 'demo.Img');
demo.BUS_STYLE_TYPE = ['nearby', 'north', 'south', 'west', 'east'];
demo.SHAPELINK_TYPE = ['lineto', 'quadto', 'cubicto'];
demo.BODY_TYPE = ['none', 'default', 'vector', 'default.vector', 'vector.default'];
demo.SEGMENT_TYPE = ['moveto', 'lineto', 'quadto', 'cubicto'];
demo.CAP_TYPE = ['butt', 'round', 'square'];
demo.JOIN_TYPE = ['miter', 'round', 'bevel'];
demo.ORIENTATION_TYPE = ['top', 'left', 'bottom', 'right'];
demo.SELECT_TYPE = ['none', 'shadow', 'border'];
demo.ARROW_SHAPE_TYPE = ['arrow.standard', 'arrow.delta', 'arrow.diamond', 'arrow.short', 'arrow.slant', 'arrow.doubledelta', 'arrow.tee', 'arrow.box', 'arrow.dot', 'arrow.tail'];

demo.Text = function (id) {
    demo.Text.superClass.constructor.call(this, id);
    this.setStyle('body.type', 'none');
    this.setStyle('label.font', '10px Arail');
    this.setStyle('label.color', '#0000FF');
    this.setSize(0, 0);
    this.setName('双击以编辑');
};
twaver.Util.ext('demo.Text', twaver.Follower);
demo.Img = function (id) {
    demo.Img.superClass.constructor.call(this, id);
    this.setImage('gw');
    this.setName('图片描述');
    this.setSize(30, 30);
};
twaver.Util.ext('demo.Img', twaver.Follower);

TopologyEditor = function () {

};
twaver.Util.ext('TopologyEditor', Object, {
    init: function (params) {
        var self = this;
        this.params = params;
        this.box = new ElementBox();
        this.layerBox = this.box.getLayerBox();
        if(this.params.viewType == 'edit' || this.params.viewType == 'view' || this.params.viewType == 'viewInstance'){
            this.network = this.createDraggableNetwork(this.box,'vector');
            this.network.setZoomManager(new twaver.vector.PhysicalZoomManager(this.network,false));
        }else{
            this.network = this.createDraggableNetwork(this.box,'canvas');
        }
        this.network.setScrollBarVisible(false); 
        this.autoLayouter = new twaver.layout.AutoLayouter(this.box);
        this.autoLayouter.setRepulsion(2);
        this.autoLayouterType = 'round';
        this.tree = new Tree(this.box);
        this.sheet = new PropertySheet(this.box);
        this.network.setMinZoom(0.01)
        this.toolbar = document.createElement('div');
        this.isInit = false;
        this.viewModeBtns = new Array();
        this.editModeBtns = new Array();
        this.selectedNode = new Object();
        this.targetNodeID = '';
        this.level = 2;
        FlowLink = function () {
            FlowLink.superClass.constructor.apply(this, arguments);
            var self1 = this;
            this.animate = new twaver.Animate({
                from: 0,
                to: 15,
                repeat: Number.POSITIVE_INFINITY,
                reverse: false,
                onUpdate: function (value) {
                    var network = self1.getClient('network');
                    if(!network) return;
                    self1._styleMap["link.flow.offset"] = 15* value;
                    network.invalidateElementUI(self);
                },
                onDone: function () {

                }
            });
        };
        twaver.Util.ext(FlowLink, twaver.Link, {
            playAnimate:function(dur,speed){
                this.animate.dur = dur || 1;
                this.animate.play();
            }
        });

        self.network.setToolTipEnabled(false)

        if (!this.isInit) {
            // this.network.getView().style.backgroundColor = '#FDFDFD';
            twaver.Defaults.PROPERTYSHEET_EXPAND_CATEGORY = false;
            this.registerImages();

            //Serilize settings
            twaver.SerializationSettings.setClientType('type_id', 'string');
            twaver.SerializationSettings.setClientType('id', 'string');
            twaver.SerializationSettings.setStyleType('lable.font','string');
            twaver.SerializationSettings.setStyleType('lable.color','string');

            var index = 0;
            this.box.addDataBoxChangeListener(function (e) {
                if (e.kind === 'preAdd' && !twaver.Util.isDeserializing()) {
                    !e.data.getName() && e.data.setName(e.data.getClassName().substr(7) + ' ' + (++index));
                }
            });
     
            var labelClientX = 0, labelClientY = 0;
            this.network.getView().addEventListener('mousedown', function (e) {
                // console.log(self)
                labelClientX = e.clientX;
                labelClientY = e.clientY;
                if(!self.network.getElementBox().getSelectionModel().getLastData()) {
                    self.selectedNode = {}
                }
                //点击右键首先恢复默认鼠标点击事件，避免创建连线的点击事件与右键菜单冲突
                // console.log(e.clientX, e.clientY, e.which)
                if(e.which==3 ){
                    self.network.setDefaultInteractions();
                    if (self.params.viewType == 'edit'||self.params.viewType == 'new'||self.params.viewType == "viewInstance"){
                        $(e.target).unbind('contextmenu');
                        // console.log(self.params)
                        var target = self.network.hitTest(e);
                        
                        // console.log(target._element)
                        if (self.network.getElementBox().getSelectionModel().getLastData()) {
                            if (target instanceof twaver.vector.ElementUI) {
                                
                                var currentNodeId = self.network.getElementBox().getSelectionModel().getLastData()._id;
                                var currentNodeName = self.network.getElementBox().getSelectionModel().getLastData()._name;
                                
                                //定制右键菜单
                                var topologyJson = new twaver.JsonSerializer(self.box).serialize();
                                var relationshipNums = getRelationshipNum(currentNodeId,topologyJson);
                                var upRelationshipNum = 0;
                                var downRelationshipNum = 0;
                                if(null != relationshipNums && relationshipNums.relationshipNum.length>0){
                                    upRelationshipNum = Math.max.apply(null, relationshipNums.relationshipNum);
                                    downRelationshipNum = Math.min.apply(null, relationshipNums.relationshipNum);
                                }else{
                                    upRelationshipNum = downRelationshipNum = 0;
                                }
                                var rightKeyItems = new Array();
                                var curItem = "";
                                if(upRelationshipNum==0&&downRelationshipNum==0){
                                    curItem = '{"label":"当前实例未发现其他关系！"}';
                                    rightKeyItems.push(eval('('+curItem+')'));
                                }else{
                                    var $_target_Node_Id = target._element._id;
                                    if(upRelationshipNum>0){
                                        for(var i=1;i<=upRelationshipNum;i++){
                                            curItem = '{"label":"向上'+i+'级","action":'+function(i){self.getCurInstanceRelation(currentNodeId,i,"up")}+'}';
                                            rightKeyItems.push(eval('('+curItem+')'));
                                        }
                                        rightKeyItems.push(null);
                                    }
                                    if(downRelationshipNum<0){
                                        for(var i=1;i<=(-1)*downRelationshipNum;i++){
                                            curItem = '{"label":"向下'+i+'级","action":'+function(i){self.getCurInstanceRelation(currentNodeId,i,"down")}+'}';
                                            rightKeyItems.push(eval('('+curItem+')'));
                                        }
                                        rightKeyItems.push(null);
                                    }
                                    curItem = '{"label":"获取全部关系","action":'+function(){self.getCurInstanceRelation(currentNodeId,"all","all")}+'}';
                                    rightKeyItems.push(eval('('+curItem+')'));
                                }
                                $(e.target).contextPopup({
                                        title: '探索关系层级菜单',
                                        items: rightKeyItems
                                        });
                            }
                            if (target instanceof twaver.vector.LabelAttachment) {
                                console.log('clicked LabelAttachment');
                            }
                        }
                    }
                }
            
            });

            var timer = 0, doubleClickInterval = 300;
            this.network.getView().addEventListener("mouseup", function(e) {
                var pageX = e.clientX, pageY = e.clientY;
                var offsetX = e.offsetX, offsetY = e.offsetY;
                var tooltip;
                if($("#leftPane").length !== 0) {
                    offsetX = offsetX + $("#leftPane").width()
                }
                console.log(pageX, pageY)
                if(Math.abs(labelClientX - pageX) < 20 && Math.abs(labelClientY - pageY) < 20) {
                    var target = self.network.hitTest(e); // 选中画布中的node
                    //排除连接线元素
                    if(target && target._element._id.indexOf("link") == -1 && target._element._id.indexOf("_") !== -1) {
                        // 记录当前的节点id
                        thisVar = target._element._id;
                        if(e.which == 1) {
                            if(self.params.viewType !== "small") {
                                var currentNodeID = self.network.getElementBox().getSelectionModel().getLastData()._id;
                                self.getInstanceDetailInfo(currentNodeID, function(info) {
                                    toolTip = demo.Util.renderToolTip(info)
                                })
                            }
                            if( $(".node-detail-info").length == 0) demo.Util.NodeDetailInfo(offsetX, offsetY, toolTip);
                                else if( currentNodeID ) demo.Util.NodeDetailInfo(offsetX, offsetY, toolTip);
                                else demo.Util.NodeDetailInfo()
                        } else if($("canvas").length == 0) {
                            demo.Util.NodeDetailInfo();
                        }else {
                            demo.Util.NodeDetailInfo();
                        }
                    } else {
                        demo.Util.NodeDetailInfo();
                    }
                }
            })
            this.network.addInteractionListener(function (e) {
                window.onresize = function (e) { self.network.invalidate(); };
                if (e.kind === 'clickElement') {
                    
                    if (timer) {
                        clearTimeout(timer);
                        timer = 0;
                    }
                    timer = setTimeout(function () {
                    }, doubleClickInterval);
                    // console.log("进来了没")
                    // console.log(self.network.getElementBox().getSelectionModel().getLastData())
                    // var currentNodeID = self.network.getElementBox().getSelectionModel().getLastData()._id;
                    // if(currentNodeID) {
                    //     self.getInstanceDetailInfo(currentNodeID, function(info) {
                    //         self.selectedNode = info;
                    //     })
                    // }else {
                    //     self.selectedNode = {}
                    // }

                    // console.log(this.selectedNode)
                } else if (e.kind === 'doubleClickElement') {
                    if (timer) {
                        clearTimeout(timer);
                        timer = 0;
                    }
                    demo.Util.NodeDetailInfo()
                    var target = self.network.hitTest(e);
                    if('edit' == self.params.viewType && target instanceof twaver.vector.LabelAttachment){
                        var nodeName = e.element.getName();
                        var input = document.createElement('div');
                        var labelFont = e.element.getStyle('lable.font');
                        if(labelFont){
                            $(input).css('font', labelFont);
                            $(input).css('color', e.element.getStyle('lable.color'));
                            $(input).css('font-size', parseInt($(input).css('font-size')) * self.network.getZoom()*2 + 'px');
                        }else{
                            e.element.setStyle('lable.font','12px PingFangSC-Medium')
                            $(input).css('font', parseInt($(input).css('font-size')) * self.network.getZoom() + 'px Arial');
                        }
                        
                        $(input).attr('contenteditable',true);
                        $(input).attr('class','eidtableDiv');
                        input.innerHTML = nodeName.replace(/\n/g,'<br>');

                        function addChangeLineSimbol(val){
                            val = val.replace(/<br>/g,'');
                            var len = 0;
                            var lastlen = 0;
                            var tempval = '';
                            var lastiValue = 0;
                            for (var i = 0; i < val.length; i++) {
                                lastlen = len;
                                var length = val.charCodeAt(i);
                                if(length>=0&&length<=128){
                                    len += 1;
                                }else{
                                    len += 2;
                                }
                                if((lastlen % 2 == 0 && len >= 12 && len % 12 == 0) || (lastlen % 2 != 0 && len > 12 && ((len-1) % 12 == 0) || len % 12 == 0)){
                                    tempval += val.substring(lastiValue,i+1) + '\n';
                                    lastiValue = i+1;
                                }
                            }
                            tempval += val.substring(lastiValue,val.length);
                            var re = /<(?!(\/?div|\/?br|\/?p|\/?img))[^>]+>/ig; //要保留其他标签修改这里
                            tempval = tempval.replace(re,'');
                            return tempval;
                        }

                        function enterIn(evt){
                            var evt=evt?evt:(window.event?window.event:null);
                            if (evt.keyCode==13){
                                if(currentElement){
                                    e.element.setName(addChangeLineSimbol($(input).html()));
                                    $(input).remove(); 
                                }
                            }
                        }
                        input.onkeydown = enterIn;
                        document.body.onmousewheel = function(){
                            e.element.setName(addChangeLineSimbol($(input).html()));
                            $(input).remove(); 
                        }
                        document.body.onmousedown = function(ee){
                            if('eidtableDiv' != ee.target.getAttribute('class')){
                                e.element.setName(addChangeLineSimbol($(input).html()));
                                $(input).remove(); 
                            }
                        }
                        var currentElement;
                        currentElement = e.element;
                        var style = input.style;    
                        style.position = 'absolute';
                        style.left = labelClientX + document.body.scrollLeft - document.body.clientLeft + 'px';
                        style.top = labelClientY + document.body.scrollTop - document.body.clientTop  + 'px';
                        style.display='';
                        style.zIndex = 9999;
                        e.element.setName('');
                        document.body.appendChild(input);
                    }
                    if('viewInstance' == self.params.viewType && target instanceof twaver.vector.ElementUI) {
                        
                    }
                }
            });
            this.network.setLinkableFunction(function (node) {
                return !(node instanceof twaver.Group);
            });
            this.intDialogs();
            this.viewModeBtns.push(demo.Util.addButton(this.toolbar, 'Refresh', 'refresh', function () { self.refreshTopo(self); }));
        }

        this.isInit = true;
        // this.initData();
        if (this.params.viewType == 'edit'||this.params.viewType == 'new') { this.bindEditModeToUI(); } else { this.bindViewModeToUI(); };
        if (this.params.viewType == 'viewInstance') { 
            this.bindLayoutInstance()
        };
    },

    getInstanceDetailInfo(module_InstanceID, callback){
        // var toolTip
        if(module_InstanceID && module_InstanceID.indexOf("_") > 0) {
            var moduleID = module_InstanceID.split("_")[0];
            var instanceID = module_InstanceID.split("_")[1];
            $.ajax({
                url: config.webServer + "instance/queryInstance.do?moduleID=" + moduleID + "&instanceID=" + instanceID,
                type: "get",
                async: false,
                xhrFields:{withCredentials:true},
                success: function(info) {
                    var toolTipObject = info.data.resultSet[0];
                    callback && callback(toolTipObject)
                },
                dataType: "json",
            })
        }
    },

    getInstancePropertyList() {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              

    },

    createDraggableNetwork: function (box,networkType) {                                                                                     
        var self = this;    
        var network;
        'vector' == networkType ? network = new twaver.vector.Network(box) : network = new twaver.canvas.Network(box);   
        network.getView().addEventListener('dragover', function (e) {
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false;
            }
            e.dataTransfer.dropEffect = 'copy';
            return false;                                                                                                                                                   
        }, false);
        network.getView().addEventListener('drop', function (e) {
            if (e.stopPropagation) {
                e.stopPropagation();
            }
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false;
            }
            $(".selectedImg").parent().parent().parent().css("background-color","") ;
            $(".selectedImg").attr("class","");
            var text = e.dataTransfer.getData('Text');
            var imageText = e.dataTransfer.getData('Image');
            var shapeText = e.dataTransfer.getData('Shape');
            if (!text) {
                return false;
            }
            if (text && text.indexOf('className:') == 0) {
                var className = text.substr(10, text.length)
                if (className === "twaver.Node") {
                    if (imageText && imageText.indexOf('image:') == 0) {
                        demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e), imageText.substr(6, imageText.length), null, e.dataTransfer);
                    } else if (shapeText && shapeText.indexOf('shape:') == 0) {
                        demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e), null, shapeText.substr(6, shapeText.length));
                    } else {
                        demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e),null,null,e.dataTransfer);
                    }
                } else {
                    demo.Util._createElement(network, text.substr(10, text.length), network.getLogicalPoint(e),null,null,e.dataTransfer);
                }
                var currentID = e.dataTransfer.getData('id');
                if(currentID && currentID.indexOf('normalImgID_')==0){
                    return false;
                }else{
                    self.getAddInstanceRalations(e.dataTransfer.getData('id'));
                }
            }
            if (text && text.indexOf('<twaver') == 0) {
                network.getElementBox().clear();
                new twaver.XmlSerializer(network.getElementBox()).deserialize(text);
            }
            return false;
        }, false);

        network.getView().setAttribute('draggable', 'true');
        network.getView().addEventListener('dragstart', function (e) {
            e.dataTransfer.effectAllowed = 'copy';
            e.dataTransfer.setData('Text', new twaver.XmlSerializer(network.getElementBox()).serialize());
        }, false);
        return network;
    },

    moveElementsToCenter: function(){
        var self = this;
       
        var datas = JSON.parse(new twaver.JsonSerializer(self.box).serialize()); //
        console.log(datas.datas.map(v => v.p.location))
        var min_x=max_x=parseFloat(datas.datas[0].p.location.x),min_y=max_y=parseFloat(datas.datas[0].p.location.y);
        var ArrayX = datas.datas.filter(v => v.p.location !== undefined).map(v => v.p.location.x);
        var ArrayY = datas.datas.filter(v => v.p.location !== undefined).map(v => v.p.location.y);
        var max_x = Math.max.apply(null, ArrayX);
        var min_x = Math.min.apply(null, ArrayX);
        var max_y = Math.max.apply(null, ArrayY);
        var min_y = Math.min.apply(null, ArrayY);
        var canvasSize = self.network.getViewRect ();
        var zoomSize_x = parseFloat(canvasSize.width)/(max_x-min_x);
        var zoomSize_y = parseFloat(canvasSize.height)/(max_y-min_y);
        var zoomSize = zoomSize_y<zoomSize_x?zoomSize_y:zoomSize_x;
        var distance_x = parseFloat(canvasSize.width)/2-(max_x+min_x)/2;
        var distance_y = parseFloat(canvasSize.height)/2-(max_y+min_y)/2;
        // console.log(datas.datas, distance_x, distance_y)
        for(var i=0;i<datas.datas.length;i++){
            if(datas.datas[i].class=='twaver.Node'){
                if(self.params.viewType == "viewInstance") {
                    datas.datas[i].p.location.x = (parseFloat(datas.datas[i].p.location.x)+distance_x);
                    datas.datas[i].p.location.y = (parseFloat(datas.datas[i].p.location.y)+distance_y);
                }else {
                    var offsetX = min_x;
                    var offsetY = min_y;
                    if(self.params.viewType == "small") {
                        
                        // zoomSize_x = zoomSize_x * 100;
                        // zoomSize_y = zoomSize_y * 100;
                        datas.datas[i].p.location.x = (parseFloat(datas.datas[i].p.location.x)+distance_x)*zoomSize*6 + 200;
                        datas.datas[i].p.location.y = (parseFloat(datas.datas[i].p.location.y)+distance_y)*zoomSize*6 + 200;
                    }else {
                        // offset = 0;
                        datas.datas[i].p.location.x = (parseFloat(datas.datas[i].p.location.x)+distance_x)*zoomSize*0.9;
                        datas.datas[i].p.location.y = (parseFloat(datas.datas[i].p.location.y)+distance_y)*zoomSize*0.9; 
                    }

                     
                }
            }
        }
        new twaver.JsonSerializer(self.box).deserialize(JSON.stringify(datas)); 
        if(self.params.viewType !== "viewInstance") self.network.zoomOverview(true);
        window.onresize = function(e) {self.network.invalidate()} ;
        // console.log(datas.datas.map(v => v.p.location))
        return JSON.stringify(datas);
    },

    viewInstanceLayout: function(num, info, topologyJson, curInstanceID){
        
        num = num || 1;
        info = info || {level: 2};
        topologyJson = topologyJson || {};
        var self = this;
        var datas = JSON.parse(new twaver.JsonSerializer(self.box).serialize());
        var height = 439;
        var width = 1043;
        var flag = {numTwo: 0, numNext: 0, sign: true, num:[]}
        // console.log(curInstanceID)  //当前节点的id
        var curInstanceLocation = datas.datas.filter((v) => {
            return v.id == curInstanceID;
        })
        var a = 0, isChange = 0;
        var u = 1
        for(var i = 0; i < info.length; i++) {
            flag.num.push(info[i].level)
        }
        num = Math.max.apply(null, flag.num)
        for(var i=0;i<datas.datas.length;i++){
            
            flag.sign = true;
            if(datas.datas[i].class=='twaver.Node'){
                if(datas.datas[i].id == this.params.topoGraphSelected[0].id) {
                    console.log(this.params.topoGraphSelected)
                    
                    datas.datas[i].p.location.x = width / 2 - 36;
                    datas.datas[i].p.location.y = height / 2 - 36;
                } else {
                    for(var j=1;j<this.params.topoGraphSelected.length;j++) {
                        if(this.params.topoGraphSelected[j].derection) {
                            u = this.params.topoGraphSelected[j].derection == "up" ? -1 : 1;
                            console.log(u)
                        }
                        if(datas.datas[i].id == this.params.topoGraphSelected[j].id) {
                            flag.numTwo++
                            datas.datas[i].p.location.x = width / 2 - 136 * u ;
                            let count = this.params.topoGraphSelected.filter(function(v, i) {
                                return v.element !== "link"
                            })
                            flag.sign = false;
                            datas.datas[i].p.location.y = height / count.length * flag.numTwo - 36;
                        }
                    }
                    
                    if(flag.sign){
                        // console.log(curInstanceLocation[0].p.location)
                        var curX = curInstanceLocation[0].p.location.x;
                        var curY = curInstanceLocation[0].p.location.y;
                        flag.numNext++;
                        var  initTopo = self.params.topoGraphSelected.filter((v, i) => {
                            return v.element == "node"
                        })
                        var levelNumOne = [];
                        for(var j = 0; j < num; j++ ) {
                            var arr = info.filter((v) => {
                                return v.level == j + 1 && v.element == "node";
                            })
                            levelNumOne.push(arr)
                        }
                        for(var j = 0; j < levelNumOne.length; j++) {
                            for(var k = 0; k < levelNumOne[j].length; k++) {
                                if(datas.datas[i].id == levelNumOne[j][k].id) {
                                    if(j !== isChange) {
                                        isChange = j + 1;
                                    }
                                    if(num == 1 || levelNumOne[j][k].level == 1) {
                                        a++;
                                        datas.datas[i].p.location.x = curX + 150 * (j + a + 1)
                                    }
                                    datas.datas[i].p.location.x = curX + 150 * ( j + 1);
                                    datas.datas[i].p.location.y = curY - 40 * (levelNumOne[j].length + 1) + 80 * (k + 1);
                                }
                            }
                        }
                    }
                }
            }
        }
        self.box.clear();
        new twaver.JsonSerializer(self.box).deserialize(JSON.stringify(datas));
        // self.moveElementsToCenter();
    },

    bindViewModeToUI: function () {
        var self = this;
        // alert("h3hh3h")
        console.log(this.params.moduleOrInstance)
        if('instance' == this.params.moduleOrInstance && this.isJSON(this.params.topoGraphSelected)){
            
            new twaver.JsonSerializer(this.box).deserialize(JSON.stringify(JSON.parse(this.params.topoGraphSelected)));
        }else{ 
            var imagePathString = "", imagePath = "", nodeNumber = 0;
            if(this.params.viewType == "viewInstance"){
                self.formateData(this.params.topoGraphSelected, self, "")
            }else {
                for(var i=0;i<this.params.topoGraphSelected.length;i++){
                    if(this.params.topoGraphSelected[i].element=='node'){
                        nodeNumber++;
                        imagePath = this.params.topoGraphSelected[i].image;
                        if(imagePathString.indexOf(imagePath)<0){
                            demo.Util.registerImage(config.webServer.substring(0,config.webServer.length-1)+imagePath, true,this.network);
                        }
                        imagePathString += imagePath;
                        imagePath = "";
                    }
                    this.createTWaverElement(this.params.topoGraphSelected[i], self);
                }
                self.autoLayouter.setRepulsion(1.6)
            }

            if (JSON.stringify(this.params.moduleOrInstance).indexOf('viewInstance') >= 0){                 
                
                self.viewInstanceLayout();
                self.box.forEach(function(element) {
                    if (element instanceof  twaver.Link) {
                        element.setStyle('link.type','parallel');
                    }
                })
                
                // })
            }else{
                if(nodeNumber<=3){
                    this.autoLayouter.doLayout('hierarchic', function () {})
                    setTimeout(function () {
                        var height = document.getElementById(self.params.divId).offsetHeight;
                        var width = document.getElementById(self.params.divId).offsetWidth;
                        self.network.setZoom(1.4);
                        self.network.adjustBounds ({x:width*0.3,y:0,width:width,height:height});
                    }, 100)
                }else{
                    this.autoLayouter.doLayout('round', function () {})
                    setTimeout(function () {
                        var height = document.getElementById(self.params.divId).offsetHeight;
                        var width = document.getElementById(self.params.divId).offsetWidth;
                        if(nodeNumber<=6){
                            self.network.setZoom(1.2);
                        }else if(nodeNumber<=10){
                            self.network.setZoom(1);
                        }else{
                            self.network.setZoom(10/nodeNumber);
                        }
                        self.network.adjustBounds ({x:width*0.3,y:0,width:width,height:height});
                    }, 100)
                }
                self.network.setMovableFunction(function(element){
                    element.getClassName()=='twaver.Node';
                })
            }
        }
        if("small"==this.params.viewType){
            setTimeout(function () {
                var networkSize = self.network.getCanvasSize ();
                if( document.getElementById(self.params.divId) ) {
                    var height = document.getElementById(self.params.divId).offsetHeight;
                    var width = document.getElementById(self.params.divId).offsetWidth;
                }
                self.network.setZoom(width/networkSize.width>height/networkSize.height?height/networkSize.height:width/networkSize.width);
                self.network.adjustBounds ({x:width*0.14,y:height*0.14,width:width*0.71,height:height*0.71}); 
                // self.moveElementsToCenter()
                    self.network.zoomOverview(true);
            }, 100); 
            self.network.setMovableFunction(function(element){
                element.getClassName()=='twaver.Node';
            })    
        }else if("viewModule" != this.params.viewType){
            this.network.setZoomDivVisible(false);
            if(this.params.viewType !== 'viewInstance') {
                setTimeout(function () {
                    // self.network.setZoom(1);
                    self.network.zoomOverview(true)
                }, 100);
            }
            
        }
        var mainPane = new BorderPane(this.network, null);
        document.getElementById(this.params.divId).style.overflow = "hidden";
        this.network.getView().style.overflow = "hidden";
        this.network.getView().style.height = "100%";
        this.network.getView().style.backgroundColor = "white";
        demo.Util.appendChild(mainPane.getView(), document.getElementById(this.params.divId), 0, 0, 0, 0);
        window.onresize = function (e) { mainPane.invalidate(); };
        this.viewModeBtns.forEach(function (e) { e.removeAttribute('hidden', ''); });
        this.editModeBtns.forEach(function (e) { e.setAttribute('hidden', '') });
    },

    bindLayoutInstance: function() {
        var self = this;
        self.initLayoutInstance();
    },
    
    bindEditModeToUI: function () {
        var self =this;
        //保存按钮绑定编辑后的拓扑图
        this.network.setZoomDivVisible(false);
        document.getElementById("saveTopology").addEventListener('click',function(){
            
            var datas = JSON.parse(new twaver.JsonSerializer(self.box).serialize()); //
            var min_x=max_x=parseFloat(datas.datas[0].p.location.x),min_y=max_y=parseFloat(datas.datas[0].p.location.y);
            var ArrayX = datas.datas.filter(v => v.p.location !== undefined).map(v => v.p.location.x);
            var ArrayY = datas.datas.filter(v => v.p.location !== undefined).map(v => v.p.location.y);
            var max_x = Math.max.apply(null, ArrayX);
            var min_x = Math.min.apply(null, ArrayX);
            var max_y = Math.max.apply(null, ArrayY);
            var min_y = Math.min.apply(null, ArrayY);
            var extral = 80;
            var ImgSize, offsetNumX, offsetNumY
            if(max_x - min_x > max_y - min_y) {
                ImgSize = max_x - min_x + extral
                offsetNumX = 0;
                offsetNumY = (ImgSize - (max_y - min_y) - extral) / 2 
            } else {
                ImgSize = max_y - min_y + extral;
                offsetNumX = (ImgSize - (max_x - min_x) - extral) / 2
                offsetNumY = 0;
            }
            var w = self.network.getView()
            var canvas = self.network.toCanvasByRegion({ x: min_x - offsetNumX, y: min_y - offsetNumY, width: ImgSize, height: ImgSize }, 120/ImgSize)
            var base64 = canvas.toDataURL("image/png")
            // document.body.innerHTML = "<img src='" + base64 + "'>"
            self.saveTopology(base64);
            // self.box.clear()
            // new twaver.JsonSerializer(self.box).deserialize(JSON.stringify(datas))
        });
        if (this.params.viewType == 'edit'){
            
            if(this.isJSON(this.params.topoGraphSelected)){
                
                new twaver.JsonSerializer(this.box).deserialize(JSON.stringify(JSON.parse(this.params.topoGraphSelected)))
                    
               
                setTimeout(function() {
                    self.network.zoomOverview(true)
                },300)  
            }
        }
        // this.network.setZoom(0.4);   
        this.network.setZoomVisibilityThresholds({ 
            label : 0.6, 
        });
        var leftPane = document.createElement("div");
        leftPane.style.overflow="auto";
        leftPane.setAttribute("id","leftPane");
        setTimeout(function(){self.initTree('',0);},100);       
        this.initEditModeToolbar();
        var rightPane = new BorderPane(this.network, this.toolbar);
        var mainPane = new SplitPane(leftPane, rightPane, 'horizontal', 0.21);
        mainPane.getView().style.backgroundColor = "white";
        mainPane.setDividerBackground("#F6F6F6");
        demo.Util.appendChild(mainPane.getView(), document.getElementById(this.params.divId), 0, 0, 0, 0);
        window.onresize = function (e) { mainPane.invalidate(); };
        demo.Util.initPropertySheet(this.sheet);
        this.viewModeBtns.forEach(function (e) { e.setAttribute('hidden', ''); });
        this.editModeBtns.forEach(function (e) { e.removeAttribute('hidden', '') });
    },

    //获取模型组列表/根据关键字搜索
    searchModel:function(instanceKeyword) {
        var tabs = null;
        (instanceKeyword == '' || instanceKeyword == undefined) ? this.instanceKeyword = '' : this.instanceKeyword = instanceKeyword;
        $.ajax({
                type: 'POST',
                xhrFields:{withCredentials:true},
                url: config.webServer+'module/getModuleLsit.do',
                data: {"keyword":instanceKeyword},
                async:false,
                success: function (data) {
                   if (data["code"] == "000000") {
                        tabs = data["data"];
                        instanceKeyword = ''
                    } else {
                        alertMsg(data.message);
                    }
                },
                dataType: 'json'
            });
        return tabs;
    },

    //保存拓扑图
    saveTopology: function (imgUrl){
        imgUrl = imgUrl || ""
        var that = this;
        // var json = this.moveElementsToCenter();
        var json = new twaver.JsonSerializer(that.box).serialize();
        var consumeGraphID = that.params.divId;
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url: config.webServer+'consumeGraph/modifyConsumeGraph.do',
            data: {"consumeGraphID":consumeGraphID,"topologyJson":json, "thumbnailPath": imgUrl},
            // data: {"consumeGraphID": consumeGraphID, "topologyJson": json},
            success: function (e) {
                if (e.code == '000000') {
                    swal('保存成功！', '请继续操作！', 'success');
                }
                else swal('保存失败！', '请继续操作！', 'error');
            },
            dataType: 'json'
        });
    },  

    registerImages: function () {
        if(this.isJSON(this.params.topoGraphSelected)){
            var elementDatas = JSON.parse(this.params.topoGraphSelected).datas;
            var imageNameString = "",imageName = "";
            for(var i=0;i<elementDatas.length;i++){
                var elementData = elementDatas[i];
                if(elementData.class=='twaver.Node'){
                    imageName = elementData.p.image;
                    if(imageNameString.indexOf(imageName)<0){
                        demo.Util.registerImage(config.webServer+"icons/"+imageName+".png", true, this.network);
                    }
                    imageNameString += elementData.p.image;
                    imageName = "";
                }
            }
        }
    },

    isJSON: function (str) {
        if (typeof str == 'string') {
            try {
                if(str.indexOf('{')>-1){
                    var obj=JSON.parse(str);
                    return true;
                }else{
                    return false;
                }

            } catch(e) {
                return false;
            }
        }
        return false;
    },

    //拖拽实例后释放鼠标触发访问该节点，获取新增实例与已存在实例间关系以及所有新增实例之间关系，用于拓扑图连线绘制。
    getAddInstanceRalations: function(addInstanceIDs){
        var self = this;
        var topologyJson = new twaver.JsonSerializer(this.box).serialize();
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url:config.webServer+'consumeGraph/getAddInstanceRalations.do',
            data:{"addInstanceIDs":addInstanceIDs,"topologyJson":topologyJson},
            success:function(data){
                for(var i=0;i<JSON.parse(data.data).length;i++){
                    self.createTWaverElement(JSON.parse(data.data)[i], self);
                }
                
            },
            dataType:'json'
        }) 
    },

    //刷新当前拓扑图，清除其中已被删除的实例及关系，同时更新实例名称有修改的实例名称，返回修改后的JSON.
    refreshTopology: function(){
        var self = this;
        var topologyJson = new twaver.JsonSerializer(this.box).serialize();
        this.box.clear();
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url:config.webServer+'consumeGraph/refreshTopology.do',
            data:{"topologyJson":topologyJson},
            success:function(data){
                new twaver.JsonSerializer(self.box).deserialize(data.data);  
            },
            dataType:'json'
        }) 
    },

    formateData(data, self, topologyJson) {
        // console.log(topologyJson)
        var returnJson = data;
        // console.log(returnJson)
        var addingElements = new twaver.List();
        var imageString = JSON.stringify(topologyJson) || "";
        // console.log(imageString)
        for(var i=0;i<returnJson.length;i++){
            if(returnJson[i].element!='link'){
                var str = '\\"id\\":\\"'  +  returnJson[i].id.toString() + '\\",\\"class\\":\\"twaver.Node\\"'; 
                if(returnJson[i].image&&imageString.indexOf(returnJson[i].image)<0){
                    if(returnJson[i].image.indexOf("/icons/") < 0) {
                        demo.Util.registerImage(config.webServer+"icons/"+returnJson[i].image+".png", true, self.network);
                    }else {
                        demo.Util.registerImage(config.webServer+returnJson[i].image, true, self.network);
                    }
                }
                if(imageString.indexOf(str) > -1) {
                    return 
                }else {
                    var element = self.createTWaverElement(returnJson[i], self);
                    imageString += returnJson[i].image;
                    addingElements.add(element);
                }
            }
        }
        for(var i=0;i<returnJson.length;i++){
            if(returnJson[i].element=='link'){
                self.createTWaverElement(returnJson[i], self);
            }
        }
        var autoLayouterTemp = new twaver.layout.AutoLayouter(self.box); 
        autoLayouterTemp.getElements = function(){return addingElements;}
        if(self.params.viewType !== "viewInstance") {
            autoLayouterTemp.doLayout("round", function () {
                // self.network.zoomOverview(true);
            });
        }
       
        
    },

    //获取所选实例对应层级对应方向的实例及其关系，num和derection同时为all时表示搜索全部，derection可取值up/down/all。注意：获取的关联实例及其关系需要过滤原始topologyJSON中已存在的实例和关系
    getCurInstanceRelation: function(curInstanceID,num,derection){
        var self = this;
        var topologyJson = new twaver.JsonSerializer(this.box).serialize();
        // console.log(topologyJson)
        var moduleID = parseInt(curInstanceID.split("_")[0]);
        var instanceID = parseInt(curInstanceID.split("_")[1]);
        
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url:config.webServer+'consumeGraph/getCurInstanceRelation.do',
            data:{"moduleID":moduleID,"instanceID":instanceID,"num":num,"derection":derection,"topologyJson":topologyJson},
            beforeSend: function( xhr ) {
                console.log($("#moduleRelationshipDiv .loading-img"))
                if($("#moduleRelationshipDiv .loading-img").length !== 0) {
                    $("#moduleRelationshipDiv .loading-img").show()
                }else {
                    if( $("#moduleRelationshipDiv").length !==0 ) {
                        demo.Util.createLoadingImg("#moduleRelationshipDiv", self, "block");
                    }else {
                        var consumeDiv = $("#leftPane").next();
                        demo.Util.createLoadingImg(consumeDiv, self, "block");
                    }
                    
                }
                
            },
            success:function(data){
                if(data.code=="000000"){
                    var autoLayouterTemp = self.formateData(data.data, self, topologyJson);
                    if(self.params.viewType == "viewInstance") {
                            var datas = JSON.parse(new twaver.JsonSerializer(self.box).serialize());
                            self.viewInstanceLayout(num, data.data, topologyJson, curInstanceID)
                    }
                    self.moveElementsToCenter()
                }else{
                    alertMsg(data.message);
                }
                   
            },
            complete: function( xhr ) {
                if($(".loading-img").length !== 0) {
                    if( $("#moduleRelationshipDiv").length !==0 ) {
                        $("#moduleRelationshipDiv .loading-img").hide()
                    }else {
                        var consumeDiv = $("#leftPane").next();
                        consumeDiv.find(".loading-img").hide()
                    }
                }else {
                    if( $("#moduleRelationshipDiv").length !==0 ) {
                        demo.Util.createLoadingImg("#moduleRelationshipDiv", self, "none");
                    }else {
                        var consumeDiv = $("#leftPane").next()[0];
                        consumeDiv.find(".loading-img").hide()
                    }
                }
            },
            dataType:'json'
        }) 
        // this.doLayout();
    },
                   
    createTWaverElement: function (item, self) {
        var box = self.box;
        var element;
        if (item.element == 'link') {
            var from = box.getDataById(item.from);
            var to = box.getDataById(item.to);
            var link = new twaver.Link((item.id+'').indexOf('link')<0?('link'+item.id):item.id,from, to);
            var linkStyle = JSON.parse(item.style);
            if (item.bundleId) link.setStyle('link.bundle.id', item.bundleId);
            link.setStyle('shadow.blur', 10);
            link.setStyle('shadow.xoffset', 6);
            link.setStyle('shadow.yoffset', 6);
            link.setStyle('label.fill', true);
            link.setStyle('label.fill.color', 'white');
            link.setStyle('label.color', 'black');
            link.setStyle('link.width', linkStyle["link.width"]);
            link.setStyle('outer.width', 0);
            link.setStyle('arrow.to.color', linkStyle["arrow.to.color"]);
            link.setStyle('arrow.from.width', linkStyle["arrow.from.width"]);
            link.setStyle('arrow.from.height', linkStyle["arrow.from.height"]);
            link.setStyle('arrow.from.color', linkStyle["arrow.from.color"]);
            link.setStyle('arrow.to.width', linkStyle["arrow.to.width"]);
            link.setStyle('arrow.to.height', linkStyle["arrow.to.height"]);
            link.setStyle('curve_type', 'bundle');
            link.setStyle('link.bundle.expanded', false);
            link.setStyle('link.bundle.gap', 10);
            link.setStyle('link.color', linkStyle["link.color"]);
            // link.setToolTip(item.limitCoditionName);
            link.setStyle('link.type',linkStyle["link.type"]);
            link.setStyle('link.pattern', linkStyle["link.pattern"]);
            // link.setStyle('link.flow', true);
            // link.setStyle('link.color', 'twaver.Util.randomColor()');
            // link.setStyle('link.flow.color', 'white');
            link.setClient('network',self.network);
            
            // link.playAnimate(3000,0);
            if (item.arrow) {
                if (item.arrow == "10" || item.arrow == "11") link.setStyle('arrow.from', true);
                if (item.arrow == "01" || item.arrow == "11") link.setStyle('arrow.to', true);
            }
            element = link;
        }

        if (item.element == 'node') {
            var node = new twaver.Node(item.id);
            if (item.icon) {
                node.setImage(item.icon);
                //node.setStyle('icons.names', [item.icon]);
                //node.setStyle('icons.position', 'bottomright.topleft');
            }
            if (item.state) {
                node.setStyle("image.state", item.state);
            }
            node.setStyle('shadow.blur', 10);
            node.setStyle('shadow.xoffset', 5);
            node.setStyle('shadow.yoffset', 5);
            node.setStyle('label.fill', true);
            node.setStyle('label.fill.color', 'white');
            node.setStyle('label.yoffset', 15);
            element = node;
        }

        if (item.element == 'group') {
            var group = new twaver.Group(item.id);
            group.s('group.fill.color', 'white');
            group.s('group.outline.width', 1);
            group.s('group.outline.color', '#226DDD');
            group.s('group.shape', 'roundrect');
            group.s('select.style', 'none');
            group.s('vector.outline.pattern', [1, 0]);
            group.s('whole.alpha', 0.5);
            group.s('group.padding', -10);
            group.s('label.position', 'topright.topleft');

            group.setExpanded(false);
            if (item.parent&&item.parent.split("_").length==3) {
                var group_parent = box.getDataById(item.parent);
                group.setParent(group_parent);
            }
            element = group;
        }

        if (item.element == 'subnetwork') {
            var subnetwork = new twaver.SubNetwork(item.id);
            if (item.parent&&item.parent.split("_").length==3) {
                var group = box.getDataById(item.parent);
                subnetwork.setParent(group);
            }
            element = subnetwork;
        }

        if (element) {
            //set client properties
            if (item.idInDB) element.setClient('id', item.idInDB);
            if (item.id) element.setClient('type_id', item.id);
            if (item.parent) {
                var group = box.getDataById(item.parent);
                element.setParent(group);
            }
            if (item.image) {
                element.setImage(demo.Util.getImageName(item.image));
            }
            element.setStyle('lable.font', '12px Arial');
            element.setStyle('lable.color', 'black');
            element.setName(item.name ? item.name : " ");
            box.add(element);
        }
        if(item.element!='link'){
            return element;
        }
    },
    doLayout: function () {
        var self = this;
        console.log(self)
        self.autoLayouter.setRepulsion(2)
        this.autoLayouter.doLayout(this.autoLayouterType, function () {
            self.network.zoomOverview(true);
            if(self.params.viewType == "viewInstance") {
                // self.network.setZoom(0.7); 
            }        
        });
    },
    
    initEditModeToolbar: function () {
        var self = this;
        this.toolbar.style.backgroundColor = '#F2F2F2';
        this.toolbar.style.height = '44px';
        this.toolbar.style.padding = '10px';
        this.toolbar.style.boxShadow = '0 2px 2px 0 rgba(0,0,0,0.10)';
        //Zoom Overview
        demo.Util.addButton(this.toolbar, 'Zoom Overview', 'zoomOverview', function () { self.network.zoomOverview(); });
        //Full screen
        if (demo.Util.isFullScreenSupported()) {
            demo.Util.addButton(this.toolbar, 'Full screen', 'fullScreen', function () {
                window.onresize = function(e) { self.network.invalidate(); }
                demo.Util.toggleFullscreen();
            });
        }
        //Do align
        demo.Util.addToogleButton(this.toolbar, 'doAlign', 'doAlign', self);
        //Auto layout
        demo.Util.addToogleButton(this.toolbar, 'autoLayout', 'autoLayout', self);

        
        //Undo/Redo
        var undoManager = this.box.getUndoManager();
        undoManager.setEnabled(true);
        var btnUndo = demo.Util.addButton(this.toolbar, 'Undo', 'undo', function () {
            undoManager.undo();
        });
        btnUndo.disabled = true;
        this.editModeBtns.push(btnUndo);
        var btnRedo = demo.Util.addButton(this.toolbar, 'Redo', 'redo', function () {
            undoManager.redo();
        });
        btnRedo.disabled = true;
        undoManager.on(function (e) {
            btnUndo.disabled = !undoManager.canUndo();
            btnRedo.disabled = !undoManager.canRedo();
        });
        this.editModeBtns.push(btnRedo);
        //Refresh
        this.editModeBtns.push(demo.Util.addButton(this.toolbar, '更新拓扑图', 'refreshTopology', function () { self.refreshTopology(); }));
        //Change Font Type
        demo.Util.addToogleButton(this.toolbar, 'changeFontType', 'changeFontType', self);
        //Change Font Size
        demo.Util.addToogleButton(this.toolbar, 'changeFontSize', 'changeFontSize', self);
        //Change Font Color
        demo.Util.addToogleButton(this.toolbar, 'changeFontColor', 'changeFontColor', self);
        //Change Font Property
        // demo.Util.addToogleButton(this.toolbar, 'changeFontProperty', 'changeFontProperty', self);

        //addLinkButton
        self.addLinkButton(this.toolbar,'parallel');
        //Change Link Type
        demo.Util.addToogleButton(this.toolbar, 'changeLinkType', 'changeLinkType', self);
        //Change FontOrLink Color
        demo.Util.addToogleButton(this.toolbar, 'changeLinkColor', 'changeLinkColor', self);       
        //Change Link Pattern
        demo.Util.addToogleButton(this.toolbar, 'changeLinkPattern', 'changeLinkPattern', self);

        setTimeout(() => { demo.Util.addDbButton(this.toolbar, self) }, 0)

        console.log(demo.Util.createLoadingImg("#moduleRelationshipDiv", self, "block"))

        console.log(this.toolbar)

        this.editModeBtns.push(demo.Util.addButton(this.toolbar, 'Create Group', 'group_icon', function () { self.createGroup(); }));
    },
    
    initLayoutInstance: function() {
        if(!document.getElementById("layoutInstance")) {
            var self = this;
            var layoutInstance = document.createElement("div");
            layoutInstance.style.height = "28px";
            layoutInstance.id = "layoutInstance";
            layoutInstance.style.paddingLeft = "25px"
            var imgName = [
                {name: "roundautoLayout", title: "环形布局", type: "round"}, 
                {name: "hierarchicautoLayout", title: "层级布局", type: "hierarchic"}, 
                {name: "symmetryautoLayout", title: "有机布局", type: "symmetry"}];
            var imgTag = ""
            for(var i = 0; i < imgName.length; i++) {
                imgTag += "<img style='margin-right: 20px' class=" + imgName[i].name + " src='../../src/assets/img/toolbar/" + imgName[i].name + ".png' style='cursor:pointer;'  title='" + imgName[i].title + "'>"
            }
            $(layoutInstance).html(imgTag);
            $("#moduleRelationshipDiv").before(layoutInstance)
            imgName.forEach(function(v) {
                $("." + v.name).on("click", function() {
                    self.autoLayouterType = v.type;
                    self.doLayout();
                    self.network.setZoom(0.4);
                })
            })
        }
    },

    
    
    doAction: function (name,type) {
        switch (name){
            case 'doAlign':
            this.doAlign(type)
            break;
            case 'autoLayout':
            this.autoLayouterType = type;
            this.doLayout();
            break;
            case 'changeFontType':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                var fontType = node.getStyle('label.font');
                node.setStyle('label.font', fontType ? fontType.substring(0,fontType.indexOf('px') + 2) + ' ' + type : '12px ' + type);
            })
            break;
            case 'changeFontSize':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                var fontType = node.getStyle('label.font');
                node.setStyle('label.font', fontType ? type + ' ' + fontType.substring(fontType.indexOf('px') + 2, fontType.length) : type + ' Arial');
            })
            break;
            case 'changeFontColor':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                node.setStyle('label.color', type);
            })
            break;
            case 'changeLinkType':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                node.setStyle('link.type', type);
            })
            break;
            case 'changeLinkColor':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                node.setStyle('link.color', type);
                node.setStyle('arrow.from.color', type);
                node.setStyle('arrow.to.color', type);
            })
            break;
            case 'changeLinkPattern':
            var nodes = this.network.getSelectionModel().getSelection().toArray();
            nodes.forEach(function (node,index) {
                var patternType = null;
                switch (type){
                    case 'solid':
                    patternType = [10,0];
                    break;
                    case 'dash1':
                    patternType = [2,2];
                    break;
                    case 'dash2':
                    patternType = [4,4];
                    break;
                    case 'dash3':
                    patternType = [6,6];
                    break;
                    case 'dash4':
                    patternType = [8,8];
                    break;
                    case 'dash5':
                    patternType = [10,10];
                    break;
                    default:
                    break;
                }
                node.setStyle('link.pattern', patternType);
            })
            break;
            default:
            break;
        }
    },
    doAlign: function (type) {
        var nodes = this.network.getSelectionModel().getSelection().toArray();
        demo.Util.align(nodes, type);
    },
    doEvenSpace: function (isHorizontal) {
        var nodes = this.network.getSelectionModel().getSelection().toArray();
        demo.Util.evenSpace(nodes, isHorizontal);
    },
    addLinkButton: function (div, src) {
        var buttonDiv = document.createElement('div');
        $(buttonDiv).css('width', '30px');
        $(buttonDiv).css('height', '30px');
        $(buttonDiv).css('float', 'left');
        $(buttonDiv).css('margin', '0');
        $(buttonDiv).css('padding', '0'); 
        var button = document.createElement('input');
        var imageName = demo.Util.getImageName(src);
        button.setAttribute('width', '25px');
        button.setAttribute('height', '25px');
        button.setAttribute('type', src ? 'image' : 'button');
        button.setAttribute('title', imageName);
        button.style.verticalAlign = 'top';
        if (src) {
            button.style.padding = '4px 4px 4px 4px';
            if (src.indexOf('/') < 0) {
                src = '../../../../../src/assets/img/toolbar/' + src + '.png';
            }
            button.setAttribute('src', src);
        } else {
            button.value = imageName;
        }

        var self = this;
        button.addEventListener('click', function (e) {
            self.network.setCreateLinkInteractions(function (fromNode, toNode) {
                var link = new Link();
                link.setStyle('link.type', imageName);
                link.setFromNode(fromNode);
                link.setToNode(toNode);
                link.setStyle('label.fill', true);
                link.setStyle('label.fill.color', 'white');
                link.setStyle('label.color', 'black');
                link.setName('自定义');
                link.setStyle('shadow.blur', 10);
                link.setStyle('shadow.xoffset', 5);
                link.setStyle('shadow.yoffset', 5);
                link.setStyle('link.width', 1);
                link.setStyle('link.color', 'black');
                link.setStyle('outer.width', 0);
                link.setStyle('arrow.from.color', 'black');
                link.setStyle('arrow.to.color', 'black');
                link.setStyle('curve_type', 'bundle');
                link.setStyle('arrow.to', true);
                link.setStyle('link.type','parallel');
                link.setStyle('link.looped.gap',20);
                return link;
            });
        }, false);
        buttonDiv.appendChild(button);
        div.appendChild(buttonDiv);
        return button;
    },
    createGroup: function () {
        var self = this;
        if (this.box.getSelectionModel().size() == 0) {
            alertMsg("No Selection");
        } else {
            var isAddGroup = true;
            this.box.getSelectionModel().getSelection().forEach(function (element) {
                 if (element instanceof twaver.Group) {
                     isAddGroup = false;
                     var tempList = [], tempLinks = [];
                     element._childList.forEach(function(e) {
                         if(e._links) {
                            e._links._as.forEach(function(link) {
                                var obj = {id: link._id, name: link._name, element: 'link', arrow: 10, from: link._toNode._id, to: link._fromNode._id};
                                if(JSON.stringify(tempLinks).indexOf(JSON.stringify(obj)) == -1){
                                    tempLinks.push(obj);
                                }
                            })
                         } 
                         tempList.push(e);
                     })
                     self.box.remove(element);
                     tempList.forEach(function(e){
                         self.box.add(e)
                     })
                     tempLinks.forEach(function(e){
                         self.createTWaverElement(e, self);
                     })
                }
             });
             if(isAddGroup) {
                 var parent = this.box.getSelectionModel().getFirstData().getParent();
                 var group = new twaver.Group();
                 group.s('group.fill.color', '#fff');
                 group.s('group.outline.width', 1);
                 group.s('group.outline.color', 'black');
                 group.s('group.shape', 'roundrect');
                 group.s('select.style', 'none');
                 group.s('vector.outline.pattern', [1, 0]);
                 group.s('whole.alpha', 0.8);
                 group.s('group.padding', 20);
                 group.s('label.position', 'topright.topleft');
                 group.setExpanded(true);
                 group.setName('自定义实例组')
                 demo.Util.registerImage('../../../../../src/assets/img/biz/server.png', true);
                 group.setImage('server');
                 this.box.add(group);
                 this.box.getSelectionModel().getSelection().forEach(function (element) {
                     if (element instanceof twaver.Node) {
                         group.addChild(element);
                     }
                 });
             }
        }
    },
    //action methods
    refreshTopo: function (self) {
        if (self.params.systemId <= 0) { alertMsg('未传入系统Id!'); return; };

        var requestParam = {
            recvAddress: self.params.appServer,
            appSystemID: self.params.systemId,
            sceneType: self.params.sceneType
        };
        var endPoint = self.params.webserver + 'dyn/ITopologyService/GetTopologyElementsByAppSystemID';
        $.getJSON(endPoint, requestParam,
            function (json) {
                if (json.code == '000000') {
                    var tempDatas = self.box.getDatas().toArray();
                    self.box.clear();
                    var items = eval(json.data);
                    for (var i = 0; i < items.length; i++) {
                        self.createTWaverElement(items[i], self);
                    }

                    //Reset location of nodes
                    tempDatas.forEach(function (oldItem) {
                        if (oldItem instanceof Node) {
                            var existNode = self.box.getDataById(oldItem.getClient('type_id'));
                            if (existNode) {
                                var location = oldItem.getLocation();
                                existNode.setLocation(location.x, location.y);
                            }
                        }
                    });

                    setTimeout(function () {
                        //self.network.zoomOverview(false);
                        self.bindEditModeToUI();
                    }, 300);
                } else alertMsg(json.message);
            });
    },
    refreshTree: function (instanceKeyword, tabNumber) {
        $(".navMenubox").remove();
        this.initTree(instanceKeyword, tabNumber);
    },
    initTree: function (instanceKeyword, tabNumber) {
        var self = this;
        var moduleList = null;
        var imgList = null;
        var displayModuleList = "block";
        var displayImg = "none";
        if(tabNumber == 0){
            moduleList = this.searchModel(instanceKeyword);
            imgList = this.getImgList();
        }else{
            displayModuleList = "none";
            displayImg = "block";
            moduleList = this.searchModel();
            imgList = this.getImgList(instanceKeyword);
        }
        var imgMenuHtml = '';
        var html = "<div class=\"navMenubox\" style=\"width:100%; \">\n" +
                "<div style=\"margin:0; height:44px; \">\n" +
                "  <div id=\"moduleInstance\" style=\"float:left;width:50%;height:100%; background:#F2F2F2; padding:15px 0 0 0; text-align:center; font-family: PingFangSC-Medium; font-size: 16px; letter-spacing: 0.34px; \">模型实例</div>\n" +
                "  <div id=\"moduleImg\" style=\"float:right;width:50%;height:100%; background:#F2F2F2; padding:15px 0 0 0; text-align:center; font-family: PingFangSC-Medium; font-size: 16px; letter-spacing: 0.34px;\">图标</div>\n" +
                "</div>\n" +
                "<div style=\"margin:20px 0 10px 10px; border: 1px solid rgba(48,59,66,0.6); border-radius:16px !important; width: 250px;height: 32px; padding:0;\">\n" +
                "\t<input placeholder=\"请输入关键字搜索\" class=\"search-enter\" name=\"keyword\" value=\""+instanceKeyword+"\" \n" +
                "\t style=\"width: 180px;height: 22px;border: none; padding:0 0 0 5px; margin:0 0 2px 15px; outline:none; font-family: PingFangSC-Medium; font-size: 14px; color: #007BD4; letter-spacing: 0.34px;\"/> \n" +
                "\t<span> <img class=\"searchModelList\" src=\"../../../../../src/assets/img/ic_search_black_24px.png\" style=\"width: 28px; height: 28px; border: none\" ></span>\n" +
                "</div>\n"+
				"  <div id=\"slimtest1\">\n" +
                "  <div class=\"imgMenu\">\n" +
                "  </div>\n" +
				"    <ul class=\"navMenu\" style=\"display:"+displayModuleList+"\">\n" ;
        var tempHtml = '';
            for(var i=0; i < moduleList.length; i++){
                tempHtml += "<li> <a onclick=\"moduleToggle(this)\" style=\"font-size: 14px\" href=\"javascript:;\" class=\"afinve\"><span>"+moduleList[i].ParentCategoryName+"</span> <span class=\"arrow\"></span> </a>\n" +
                            "        <ul class=\"sub-menu\" style=\"font-size: 14px\">\n" ;
                //以下部分为四层树菜单
                for(var j=0; j < moduleList[i].Children.length; j++){
                    tempHtml +=  "<li><a onclick=\"moduleToggle(this)\" style=\"font-size: 14px\" href=\"javascript:;\" class=\"afinve\"><span class=\"arrow\"></span><span id=\""+moduleList[i].ParentCategoryName+"_"+moduleList[i].Children[j].CategoryID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span>"+moduleList[i].Children[j].CategoryName+"</span></a>" +
                            "        <ul class=\"sub-menu\">\n";
                    for(var k=0; k < moduleList[i].Children[j].Children.length; k++){
                        tempHtml +=  "<li><a href=\"javascript:; \" style=\"font-size:14px;\"  onclick=\"getInstanceListByModule(this,"+moduleList[i].Children[j].Children[k].moduleID+")\"><span class=\"arrow\"></span><span class=\"moduleImgDiv\"  id=\""+moduleList[i].Children[j].CategoryName+"_"+moduleList[i].Children[j].Children[k].moduleID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span>"+moduleList[i].Children[j].Children[k].moduleName+"</span></a></li>\n"
                    }
                    tempHtml += "</ul>\n</li>";
                }
                //以下部分为三层树菜单
                // for(var j=0;j<moduleList[i].Children.length;j++){
                //    tempHtml +=  "<li><a href=\"javascript:;\" onclick=\"getInstanceListByModule(this,"+moduleList[i].Children[j].moduleID+")\"><span class=\"arrow\"></span><span class=\"moduleImgDiv\" id=\""+moduleList[i].CategoryName+"_"+moduleList[i].Children[j].moduleID+"\" style=\"width:30px; heigth:30px; display:inline\"></span><span>"+moduleList[i].Children[j].moduleName+"</span></a></li>\n"
                // }
                tempHtml += "</ul>\n</li>";
            }
            html += tempHtml + "  </ul>\n</div>\n</div>";
        $("#leftPane").append(html);
        //为每个模型添加可以拖动的图标
        for(var i=0;i<moduleList.length;i++){
            for(var j=0;j<moduleList[i].Children.length;j++){
                for(var k=0; k < moduleList[i].Children[j].Children.length; k++){
                    demo.Util.addDraggableButton(document.getElementById(moduleList[i].Children[j].CategoryName+"_"+moduleList[i].Children[j].Children[k].moduleID), moduleList[i].Children[j].Children[k].moduleName, moduleList[i].Children[j].Children[k].imagePath, 'demo.Img');	
                }	
            }
        }     

        imgMenuHtml += '<div class=\"imgListDiv\"  style=\"display:'+displayImg+'; width:279px; \">';
        for(var i=0;i<imgList.length;i++){
            imgMenuHtml += '<div onclick=\"imgListtoggle('+i+')\" class=\"imageGroupName\" style=\"margin:11px; width:279px; border: none; outline:none; font-family: PingFangSC-Medium; font-size: 14px; color: rgba(0,0,0,0.50); letter-spacing: 0.34px;\">\n'
                + '          <div class=\"imageGroupArrow\" style=\"float:left; width: 0;height: 0; margin:5px; border-top: 5px solid transparent;border-left: 10px solid rgba(0,0,0,0.5);border-bottom: 5px solid transparent;\"></div>'
                + imgList[i].imageGroupName + '(' + imgList[i].Children.length + ')' 
                + '         </div>\n<div class=\"imgListInGroup\" style=\"width:279px; float:left; display:none; \">';
            var imgListInGroup = imgList[i].Children;
            for(var j=0;j<imgListInGroup.length;j++){
                imgMenuHtml += '<span id=\"'+'normalImgID_'+imgListInGroup[j].imageName+'_'+imgListInGroup[j].imageID+'\" style=\"width:50px; height:50px; margin:0px; padding:0; \"><img style=\"width:30px; height:30px; margin:10px; padding:0; \" src=\"'+imgListInGroup[j].imagePath+'\"/></span>'
            }
            imgMenuHtml += '</div>';
        }
        imgMenuHtml += '</div>';
        $(".imgMenu").append(imgMenuHtml);
        //图片设置为可拖动创建节点的图标
        for(var i=0;i<imgList.length;i++){
            var imgListInGroup = imgList[i].Children;
            for(var j=0;j<imgListInGroup.length;j++){
                demo.Util.addDraggableButton(document.getElementById('normalImgID_'+imgListInGroup[j].imageName+'_'+imgListInGroup[j].imageID), imgListInGroup[j].imageName,imgListInGroup[j].imagePath, 'demo.normalImg');	
            }
        } 
        function searchInput() {
            var tabNumber = 0;
            if("block" == $(".imgListDiv").css("display")){
               tabNumber = 1; 
            }
            var keyword = $(".navMenubox").find('input[name="keyword"]').val();
            self.refreshTree(keyword, tabNumber);
        }

        $(".searchModelList")[0].addEventListener('click',function(){
            searchInput()
        })             

        $(".search-enter").on("keydown", function(e) {
            if(e.keyCode == 13) {
                searchInput()
            }
        })
        this.changeTab(tabNumber);
    },
    changeTab: function (tabNumber) {
        var self = this;
        if(tabNumber == 0){
            $('#moduleInstance').css("border-bottom","2px solid #007BD4");
            $('#moduleInstance').css("color","#007BD4");
            $('#moduleImg').css("color","rgba(0,0,0,0.60)");
        }else{
            $('#moduleImg').css("border-bottom","2px solid #007BD4");
            $('#moduleImg').css("color","#007BD4");
            $('#moduleInstance').css("color","rgba(0,0,0,0.60)");
        }
        
        $('#moduleInstance').on('click',function(){
            self.refreshTree('', tabNumber);
            $(".imgListDiv").css("display","none");
            $(".navMenu").show();
            $('#moduleImg').css("color","rgba(0,0,0,0.60)");
            $('#moduleInstance').css("color","#007BD4");
            $('#moduleImg').css("border-bottom","none");
            $('#moduleInstance').css("border-bottom","2px solid #007BD4");
        })
        $('#moduleImg').on('click',function(){
            self.refreshTree('', tabNumber);
            $(".imgListDiv").css("display","block");
            $(".navMenu").hide();
            $('#moduleInstance').css("color","rgba(0,0,0,0.60)");
            $('#moduleImg').css("color","#007BD4");
            $('#moduleInstance').css("border-bottom","none");
            $('#moduleImg').css("border-bottom","2px solid #007BD4");
        })
    },
    getImgList: function (instanceKeyword) {
        var imgList = null;
        $.ajax({
            type: 'POST',
            async: false,
            xhrFields: {withCredentials:true},
            url: config.webServer+'moduleImage/getModuleImageList.do',
            data: {imageName:instanceKeyword},
            success: function (data) {
                if('000000'==data.code){
                    imgList = data.data;
                }else{
                    alertMsg(data.message);
                }
            },
            dataType: 'json'
        })
        return imgList;
    },
    intDialogs: function () {
        if ($('#setTextPropertyDialog').length < 1) {
            var temp = '<div class="modal fade" id="setTextPropertyDialog" tabindex="-1" role="dialog" aria-hidden="true">                                                                 '
                + '    <div class="modal-dialog" style="width:450px;">                                                                                                                 '
                + '        <div class="modal-content">                                                                                                                                 '
                + '            <div class="modal-header">                                                                                                                              '
                + '                <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button>         '
                + '                <h4 class="modal-title">编辑文本</h4>                                                                                                               '
                + '            </div>                                                                                                                                                  '
                + '            <div class="modal-body">                                                                                                                                '
                + '                <div class="form-group">                                                                       '
                + '                    <label for="textName" class="col-sm-4 control-label">名称：</label>                                                                      '
                + '                    <div class="col-sm-8">                                                                       '
                + '                        <input type="text" class="form-control" id="textName">                                                                       '
                + '                    </div>                                                                       '
                + '                    <div class="clearfix"></div>                                                                       '
                + '                </div>                                                                       '
                + '                <div class="form-group">                                                                                                                            '
                + '                    <label for="fontFamily" class="col-sm-4 control-label">字体种类：</label>                                                                       '
                + '                    <div class="col-sm-8">                                                                                                                          '
                + '                        <input type="text" class="form-control" id="fontFamily">                                                                                    '
                + '                    </div>                                                                                                                                          '
                + '                    <div class="clearfix"></div>                                                                                                                    '
                + '                </div>                                                                                                                                              '
                + '                <div class="form-group">                                                                                                                            '
                + '                    <label for="fontSize" class="col-sm-4 control-label">字体大小：</label>                                                                         '
                + '                    <div class="col-sm-8">                                                                                                                          '
                + '                        <input type="text" class="form-control" id="fontSize">                                                                                      '
                + '                    </div>                                                                                                                                          '
                + '                    <div class="clearfix"></div>                                                                                                                    '
                + '                </div>                                                                                                                                              '
                + '                <div class="form-group">                                                                                                                            '
                + '                    <label for="fontColor" class="col-sm-4 control-label">字体颜色：</label>                                                                        '
                + '                    <div class="col-sm-8">                                                                                                                          '
                + '                        <input type="text" class="form-control" id="fontColor">                                                                                     '
                + '                    </div>                                                                                                                                          '
                + '                    <div class="clearfix"></div>                                                                                                                    '
                + '                </div>                                                                                                                                              '
                + '            </div>                                                                                                                                                  '
                + '            <div class="modal-footer">                                                                                                                              '
                + '                <button type="button" class="btn btn-default" data-dismiss="modal">关闭</button>                                                                    '
                + '                <button type="button" class="btn btn-primary" id="setTextPropertyDialogClose">确定</button>                                                                                         '
                + '            </div>                                                                                                                                                  '
                + '        </div>                                                                                                                                                      '
                + '    </div>                                                                                                                                                          '
                + '</div>                                                                                                                                                              ';

            document.body.appendChild($(temp)[0]);
        }

        if ($('#infoDialog').length < 1) {
            var temp = ' <div class="modal fade" id="infoDialog" tabindex="-1" role="dialog" aria-hidden="true" >                                                                      '
                + '     <div class="modal-dialog" style="width:450px;">                                                                                                          '
                + '         <div class="modal-content">                                                                                                                          '
                + '             <div class="modal-header">                                                                                                                       '
                + '                 <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button>  '
                + '                 <h4 class="modal-title">信息</h4>                                                                                                            '
                + '             </div>                                                                                                                                           '
                + '             <div class="modal-body">                                                                                                                         '
                + '                 <div style="font-weight:bold;font-size:15px;color:green;" id="infoMsg">保存成功。</div>                                                      '
                + '             </div>                                                                                                                                           '
                + '             <div class="modal-footer">                                                                                                                       '
                + '                 <button type="button" class="btn btn-default" data-dismiss="modal">关闭</button>                                                             '
                + '             </div>                                                                                                                                           '
                + '         </div>                                                                                                                                               '
                + '     </div>                                                                                                                                                   '
                + ' </div>                                                                                                                                                       ';
            document.body.appendChild($(temp)[0]);
        }

        if ($('#setImgPropertyDialog').length < 1) {
            var temp = ' <div class="modal fade" id="setImgPropertyDialog" tabindex="-1" role="dialog" aria-hidden="true">                                                           '
                + '     <div class="modal-dialog" style="width:450px;">                                                                                                         '
                + '         <div class="modal-content">                                                                                                                         '
                + '             <div class="modal-header">                                                                                                                      '
                + '                 <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button> '
                + '                 <h4 class="modal-title">编辑图片信息</h4>                                                                                                   '
                + '             </div>                                                                                                                                          '
                + '             <div class="modal-body">                                                                                                                        '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="imgName" class="col-sm-4 control-label">图片描述：</label>                                                                  '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <input type="text" class="form-control" id="imgName">                                                                               '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="images" class="col-sm-4 control-label">图片：</label>                                                                       '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <select id="images"  class="form-control">                                                                                          '
                + '                             <option value="cloud">Cloud</option>                                                                                            '
                + '                             <option value="icon_server">server</option>                                                                                     '
                + '                             <option value="router">Router</option>                                                                                          '
                + '                             <option value="laptop">PC</option>                                                                                              '
                + '                         </select>                                                                                                                           '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="imgWidth" class="col-sm-4 control-label">图片宽度：</label>                                                                 '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <input type="text" class="form-control" id="imgWidth">                                                                              '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="imgHeight" class="col-sm-4 control-label">图片高度：</label>                                                                '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <input type="text" class="form-control" id="imgHeight">                                                                             '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '             </div>                                                                                                                                          '
                + '             <div class="modal-footer">                                                                                                                      '
                + '                 <button type="button" class="btn btn-default" data-dismiss="modal">关闭</button>                                                            '
                + '                 <button type="button" class="btn btn-primary" id="setImgPropertyDialogClose">确定</button>                                                  '
                + '             </div>                                                                                                                                          '
                + '         </div>                                                                                                                                              '
                + '     </div>                                                                                                                                                  '
                + ' </div>                                                                                                                                                      ';
            document.body.appendChild($(temp)[0]);
        };
    }
});

function alertMsg(msg) {
    $('#infoMsg').text(msg);
    $('#infoDialog').modal('show');
}                                                                                  '
                + '            <div class="modal-footer">                                                                                                                              '
                + '                <button type="button" class="btn btn-default" data-dismiss="modal">关闭</button>                                                                    '
                + '                <button type="button" class="btn btn-primary" id="setTextPropertyDialogClose">确定</button>                                                                                         '
                + '            </div>                                                                                                                                                  '
                + '        </div>                                                                                                                                                      '
                + '    </div>                                                                                                                                                          '
                + '</div>                                                                                                                                                              ';

            document.body.appendChild($(temp)[0]);
        }

        if ($('#infoDialog').length < 1) {
            var temp = ' <div class="modal fade" id="infoDialog" tabindex="-1" role="dialog" aria-hidden="true" >                                                                      '
                + '     <div class="modal-dialog" style="width:450px;">                                                                                                          '
                + '         <div class="modal-content">                                                                                                                          '
                + '             <div class="modal-header">                                                                                                                       '
                + '                 <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button>  '
                + '                 <h4 class="modal-title">信息</h4>                                                                                                            '
                + '             </div>                                                                                                                                           '
                + '             <div class="modal-body">                                                                                                                         '
                + '                 <div style="font-weight:bold;font-size:15px;color:green;" id="infoMsg">保存成功。</div>                                                      '
                + '             </div>                                                                                                                                           '
                + '             <div class="modal-footer">                                                                                                                       '
                + '                 <button type="button" class="btn btn-default" data-dismiss="modal">关闭</button>                                                             '
                + '             </div>                                                                                                                                           '
                + '         </div>                                                                                                                                               '
                + '     </div>                                                                                                                                                   '
                + ' </div>                                                                                                                                                       ';
            document.body.appendChild($(temp)[0]);
        }

        if ($('#setImgPropertyDialog').length < 1) {
            var temp = ' <div class="modal fade" id="setImgPropertyDialog" tabindex="-1" role="dialog" aria-hidden="true">                                                           '
                + '     <div class="modal-dialog" style="width:450px;">                                                                                                         '
                + '         <div class="modal-content">                                                                                                                         '
                + '             <div class="modal-header">                                                                                                                      '
                + '                 <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button> '
                + '                 <h4 class="modal-title">编辑图片信息</h4>                                                                                                   '
                + '             </div>                                                                                                                                          '
                + '             <div class="modal-body">                                                                                                                        '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="imgName" class="col-sm-4 control-label">图片描述：</label>                                                                  '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <input type="text" class="form-control" id="imgName">                                                                               '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="images" class="col-sm-4 control-label">图片：</label>                                                                       '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <select id="images"  class="form-control">                                                                                          '
                + '                             <option value="cloud">Cloud</option>                                                                                            '
                + '                             <option value="icon_server">server</option>                                                                                     '
                + '                             <option value="router">Router</option>                                                                                          '
                + '                             <option value="laptop">PC</option>                                                                                              '
                + '                         </select>                                                                                                                           '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="imgWidth" class="col-sm-4 control-label">图片宽度：</label>                                                                 '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <input type="text" class="form-control" id="imgWidth">                                                                              '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '                 <div class="form-group">                                                                                                                    '
                + '                     <label for="imgHeight" class="col-sm-4 control-label">图片高度：</label>                                                                '
                + '                     <div class="col-sm-8">                                                                                                                  '
                + '                         <input type="text" class="form-control" id="imgHeight">                                                                             '
                + '                     </div>                                                                                                                                  '
                + '                     <div class="clearfix"></div>                                                                                                            '
                + '                 </div>                                                                                                                                      '
                + '             </div>                                                                                                                                          '
                + '             <div class="modal-footer">                                                                                                                      '
                + '                 <button type="button" class="btn btn-default" data-dismiss="modal">关闭</button>                                                            '
                + '                 <button type="button" class="btn btn-primary" id="setImgPropertyDialogClose">确定</button>                                                  '
                + '             </div>                                                                                                                                          '
                + '         </div>                                                                                                                                              '
                + '     </div>                                                                                                                                                  '
                + ' </div>                                                                                                                                                      ';
            document.body.appendChild($(temp)[0]);
        };
    }
});

function alertMsg(msg) {
    $('#infoMsg').text(msg);
    $('#infoDialog').modal('show');
}