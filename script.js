
// Add a habit
$(document).ready(function() {
    $('#addTaskButton').on('click', function() {
        var task = $('#taskInput').val().trim();

if (task !== '') {
    var $newHabit = $('<li>')
        .text(task)
        .addClass('cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50');
    $('#list-container').append($newHabit);
    $('#taskInput').val('');
} else {
    alert('Please enter a task');
}
    });

   // Move habit to completed list
    $('#list-container').on('click', 'li', function() {
        $(this).appendTo('#completed-list');
    });

    $('#list-container').on('click', 'li', function() {
    $(this)
        .removeClass('border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50')
        .addClass('border-slate-200 bg-slate-50 text-slate-700 line-through opacity-80')
        .appendTo('#completed-list');
});

// Effects
$(document).ready(function() {
    $('#list-container').on('click', 'li', function() {
        var $item = $(this);

    
        $item
            .removeClass('bg-slate-50')
            .css('background-color', '#eb3072') 
            .fadeOut(700, function() {
               
                $item
                    .css('background-color', '')
                    .removeClass('border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50')
                    .addClass('border-emerald-200 bg-emerald-50 text-emerald-800 line-through opacity-80')
                    .appendTo('#completed-list')
                    .fadeIn(500);
            });

    });
});
});