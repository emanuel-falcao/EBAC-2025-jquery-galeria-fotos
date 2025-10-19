

$(document).ready(function () {
    
    $('#form-tarefa').on('submit', function (e) {
        e.preventDefault(); 
        // Pega o valor do campo de entrada
        const nomeDaTarefa = $('#nome-tarefa').val(); 
        
        const novoItem = $('<li></li>').text(nomeDaTarefa); 

        $('#lista-de-tarefas').append(novoItem); 
        
        $('#nome-tarefa').val('');
    });
   
    $('#lista-de-tarefas').on('click', 'li', function() {
        
        $(this).toggleClass('riscado'); 
    });
});