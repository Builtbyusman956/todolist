$(function(){
$('#task-list').on('click', '.delete', function(){
    $(this).closest('label').remove();
  });


  $('#add-btn, #add-icon').on('click', function(){
    const task = prompt("Enter new task:");
    if(task){
      $('#task-list').append(`
        <label>
          <input type="checkbox" value="${task}"> ${task}
          <i class="fa-solid fa-trash delete"></i>
        </label>
      `);
    }
  });
});
