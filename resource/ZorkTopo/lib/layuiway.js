layui.use('layer', function(){ //独立版的layer无需执行这一句
    var $ = layui.jquery, 
    layer = layui.layer; //独立版的layer无需执行这一句
    
    //触发事件
    var active = {
        setTop: function(){
            console.log("lalalalaaaa")
          var that = this; 
          //多窗口模式，层叠置顶
          layer.open({
            type: 2 ,//此处以iframe举例
            title: '当你选择该窗体时，即会在最顶端',
            area: ['390px', '260px'] ,
            shade: 0,
            maxmin: true ,
            offset: [ //为了演示，随机坐标
              Math.random()*($(window).height()-300),
              Math.random()*($(window).width()-390)
            ] ,
            content: '<p>啦啦啦啦啦啦啊啊啊啊</p>',
            btn: ['继续弹出', '全部关闭'], //只是为了演示
            yes: function(){
              $(that).click(); 
            },
            btn2: function(){
              layer.closeAll();
            },
            
            zIndex: layer.zIndex  ,//重点1
           success: function(layero){
              layer.setTop(layero); //重点2
            }
          });
        }
      };
      
      $('.layui-btn').on('click', function(){
        var othis = $(this),
        method = othis.data('method');
        active[method] ? active[method].call(this, othis) : '';
      });
      
    });