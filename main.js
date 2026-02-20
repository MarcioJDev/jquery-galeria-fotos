$(document).ready(function() {
    $('header button').click(function() {
            $('form').slideDown();
        })

        $('#botao-cancelar').click(function() {
            $('form').slideUp();
        })

        $('form').on('submit', function(e) {
            e.preventDefault(); 
            const enderedoDaNovaImagem = $('#endereco-imagem-nova').val();
            const novoItem = $('<li style="display:none"></li>');
            $(`<img src="${enderedoDaNovaImagem}" />`).appendTo(novoItem);
            $(`
                <div class="overlay-link">
                    <a href="${enderedoDaNovaImagem}" target="_blank" class="link-imagem">
                    Ver imagem em tamanho real
                    </a>
                </div>
                `).appendTo(novoItem);
            $(novoItem).appendTo('ul');
            $(novoItem).fadeIn(1000);
            $('#endereco-imagem-nova').val('');
        })
})
