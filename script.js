/********************************************************
 * Functionalities for a Password Generator
 * 
 * @author (Anyanwu Benedict Chuwkwuemeka)
 * @version 0.01
 ********************************************************/


    // Combines 4 strings in a random order
    function cmbRand(a, b, c, d)
    {
        const arr = [a, b, c, d];

        for (let i = arr.length - 1; i > 0; i--) 
        {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }

        return arr.join(''); 
    }

    
    // Generates random strings of pre-selected lengths and values
    function genPwd(size = 16, upc = true, lwc = true, num = true, sym = true) 
    {
        try
        {
            const length = size;
            const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`~!@#$%^&*()-_=+[{\]}|;:'\",<./?>]";
            const upc_part = (upc == false) ? "" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const lwr_part = (lwc == false) ? "" : "abcdefghijklmnopqrstuvwxyz";
            const num_part = (num == false) ? "" : "012345678";
            const sym_part = (sym == false) ? "" : "`~!@#$%^&*()-_=+[{\]}|;:'\",<./?>]";

            let charalll = cmbRand(upc_part, lwr_part, num_part, sym_part);

            if((upc == false && lwc == false && num == false && sym == false)) charalll = chars;
            
            let result = '';

            for (let i = length; i > 0; --i) result += charalll[Math.floor(Math.random() * charalll.length)];
        
            navigator.clipboard.writeText(result);

            setTimeout(() => alert("Password generated and copied to clipboard"), 25);
        }
        catch(error)
        {
            console.error(error);
            if((confirm("Something went wrong. Reload page?"))) window.location.reload();
        }
    }


    window.onload = () => 
    {
        window.oncontextmenu = (e) => e.preventDefault();

        document.getElementById("pwd_len").oninput = (e) => 
        {
            document.querySelector(".rng_val").textContent = `Length: ${e.target.closest("#pwd_len").value}`;
        }

        document.getElementById("genpwd").onclick = () =>
        {
            try
            {
                const inp = Number(document.getElementById("pwd_len")?.value);
                const len = (!isNaN(inp)) ? inp : 16;
                const sel_upc = (document.querySelector("#pwd_upc:not(:checked)")) ? false : true;
                const sel_lwc = (document.querySelector("#pwd_lwc:not(:checked)")) ? false : true;
                const sel_num = (document.querySelector("#pwd_num:not(:checked)")) ? false : true;
                const sel_sym = (document.querySelector("#pwd_sym:not(:checked)")) ? false : true;

                genPwd(len, sel_upc, sel_lwc, sel_num, sel_sym);
            }
            catch(error)
            {
                console.error(error);
                if((confirm("Something went wrong. Reload page?"))) window.location.reload();
            }
        }
    }
    