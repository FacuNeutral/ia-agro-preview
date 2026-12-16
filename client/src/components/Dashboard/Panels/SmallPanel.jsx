import React from 'react'
import scss from "@sass/components/panels/panels.module.scss";
export const SmallPanel = () => {
    return (
        <div className={scss.small_panel}>

            <div className={scss.box}>
                <p>Temperatura Actual</p>
                <p>25 ° C</p>
            </div>
            <div className={scss.box}>
                <div className={scss.icon}>
                    <img src="https://res.cloudinary.com/dz9smi3nc/image/upload/v1709747192/Agro/Panel/small/Vector_h5e2wl.svg" alt="" />
                </div>
            </div>

        </div>
    )
}
