/**
 * Google Apps Script 代码
 * 
 * 使用说明：
 * 1. 打开 Google Sheets，创建一个新的表格
 * 2. 在第一行添加表头：姓名, 昵称, 出席人数, 素食者, 婴儿椅, 联系方式, 备注, 提交时间
 * 3. 打开 Google Apps Script (扩展 -> Apps Script)
 * 4. 将下面的代码粘贴进去
 * 5. 点击"部署" -> "新建部署" -> 选择"Web 应用"
 * 6. 执行身份选择"我"
 * 具有访问权限的用户选择"所有人"
 * 7. 点击"部署"，复制Web应用URL
 * 8. 将URL粘贴到index.html中的GOOGLE_SCRIPT_URL变量
 */

function doPost(e) {
  try {
    // 获取Google Sheets
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 解析POST数据
    const data = JSON.parse(e.postData.contents);
    
    // 获取当前时间
    const timestamp = new Date();
    
    // 准备要写入的数据行
    const row = [
      data.name || '',           // 姓名
      data.nickname || '',       // 昵称
      data.attendees || '',     // 出席人数
      data.vegetarian || '',    // 素食者
      data.babychair || '',     // 婴儿椅
      data.contact || '',       // 联系方式
      data.remarks || '',       // 备注
      timestamp                 // 提交时间
    ];
    
    // 追加数据到表格
    sheet.appendRow(row);
    
    // 返回成功响应
    return ContentService.createTextOutput(
      JSON.stringify({ success: true, message: '数据已成功提交' })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // 返回错误响应
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// 测试函数（可选，用于测试脚本是否正常工作）
function test() {
  const testData = {
    name: '测试',
    nickname: 'Test',
    attendees: '2',
    vegetarian: 'none',
    babychair: '0',
    contact: '1234567890',
    remarks: '测试备注'
  };
  
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}

